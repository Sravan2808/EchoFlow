const spotify = 'https://open.spotify.com/*'
const storage = chrome.storage.local

async function readPlayer() {
  if (!await chrome.permissions.contains({ origins: [spotify] })) {
    return { status: 'Spotify site access needed' }
  }

  const tabs = await chrome.tabs.query({ url: spotify })
  const { lastPlayed, trackId } = await storage.get(['lastPlayed', 'trackId'])
  const idle = reason => lastPlayed
    ? { status: 'Last Played', title: lastPlayed, trackId, reason }
    : { status: reason }

  if (!tabs.length) return idle('Spotify closed')
  if (tabs.length > 1) return idle('Keep just one Spotify tab open')
  const tab = tabs[0]
  if (tab.incognito || tab.status === 'loading') return idle('Waiting for Spotify')
  if (tab.mutedInfo?.muted) return idle('Spotify tab muted')
  if (tab.audible !== true) return idle('Spotify quiet')

  // The tab label is a single string. Never guess artist boundaries.
  const title = tab.title?.trim()
  if (!title || /^(?:spotify(?:\s*[-:•–—|]?\s*web player\b.*)?|advertisement|spotify ad|ad break)$/i.test(title)) {
    return idle('Track title unavailable')
  }
  const track = await chrome.tabs.sendMessage(tab.id, 'current-track').catch(() => null)
  const id = track?.title === title && /^[a-zA-Z0-9]{22}$/.test(track.id)
    ? track.id
    : lastPlayed === title ? trackId ?? null : null
  if (lastPlayed !== title || id !== trackId) {
    await storage.set({ lastPlayed: title, trackId: id })
  }
  return { status: 'Now Playing', title, trackId: id }
}

// Serialize reads and writes so a slower earlier event cannot overwrite a newer song.
let pending = Promise.resolve()
function refresh() {
  pending = pending.then(readPlayer).catch(() => ({ status: 'Could not check Spotify' }))
  return pending
}

chrome.tabs.onUpdated.addListener((_id, change) => {
  if (['title', 'audible', 'mutedInfo', 'url', 'status'].some(key => key in change)) refresh()
})
chrome.tabs.onRemoved.addListener(() => { refresh() })
chrome.runtime.onInstalled.addListener(() => { refresh() })
chrome.runtime.onStartup.addListener(() => { refresh() })
chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (message !== 'player-state' || sender.id !== chrome.runtime.id) return false
  refresh().then(reply)
  return true
})

