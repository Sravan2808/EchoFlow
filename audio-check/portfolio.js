const desktop = window.matchMedia('(min-width: 1024px)')
const allowedOrigins = ['https://www.sravansurya.in', 'http://localhost:3000']

if (allowedOrigins.includes(location.origin) && !chrome.extension.inIncognitoContext) {
  let timer
  let current
  let generation = 0

  function clear(widget) {
    if (!widget) return
    widget.replaceChildren()
    const link = widget.closest('a')
    if (link) link.href = 'https://open.spotify.com/'
  }

  async function update() {
    clearTimeout(timer)
    const request = ++generation
    const widget = document.querySelector('[data-echoflow-player]')
    if (current && current !== widget) clear(current)
    current = widget
    if (!desktop.matches || document.hidden) {
      clear(widget)
      return
    }

    if (widget) {
      try {
        const { status, title, trackId } = await chrome.runtime.sendMessage('player-state')
        if (request !== generation) return
        if (title && (status === 'Now Playing' || status === 'Last Played')) {
          const link = widget.closest('a')
          const url = 'https://open.spotify.com/' + (
            /^[a-zA-Z0-9]{22}$/.test(trackId) ? 'track/' + trackId : 'search/' + encodeURIComponent(title)
          )
          if (link && link.href !== url) link.href = url
          const text = status + ' \u2014 ' + title
          if (widget.textContent !== text) widget.textContent = text
        } else {
          clear(widget)
        }
      } catch {
        if (request !== generation) return
        clear(widget)
        if (!chrome.runtime.id) return
      }
    }
    // The portfolio can mount the widget after client-side navigation.
    timer = setTimeout(update, 3000)
  }

  desktop.addEventListener('change', update)
  document.addEventListener('visibilitychange', update)
  update()
}
