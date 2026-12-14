// Only read the title link in the player. A playlist URL may be unrelated.
chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (sender.id !== chrome.runtime.id || message !== 'current-track') return
  const player = document.querySelector('[data-testid="now-playing-widget"]') ||
    document.querySelector('[data-testid="now-playing-bar"]')
  const link = player?.querySelector('[data-testid="context-item-link"][href*="/track/"], [data-testid="context-item-info-title"] a[href*="/track/"], a[href*="/track/"]')
  const id = link?.pathname.match(/\/track\/([a-zA-Z0-9]{22})\/?$/)?.[1]
  const name = link?.textContent.trim()
  const matches = name && document.title.toLowerCase().includes(name.toLowerCase())
  reply(id && matches ? { id, title: document.title.trim() } : null)
})
