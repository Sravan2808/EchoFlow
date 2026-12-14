const statusLabel = document.querySelector('#status')
const details = document.querySelector('#details')
const titleLabel = document.querySelector('#title')
const note = document.querySelector('#note')

function render({ status, title = '', reason = '' }) {
  if (statusLabel.textContent !== status) statusLabel.textContent = status
  if (titleLabel.textContent !== title) titleLabel.textContent = title
  details.hidden = !title
  note.textContent = (reason ? reason + '. ' : '') + 'Only the latest Spotify label is saved on this device. The desktop portfolio can display it in this browser.'
}

async function checkAudio() {
  try {
    render(await chrome.runtime.sendMessage('player-state'))
  } catch {
    render({ status: 'Reopen EchoFlow to reconnect' })
  } finally {
    setTimeout(checkAudio, 1000)
  }
}

checkAudio()

