# EchoFlow

A local browser extension that shows the Spotify Web Player tab title while audio is active. When the tab goes quiet or closes, **Last Played** shows the most recent saved label.

## Run locally

1. Download and extract this repository or clone it.
2. Open `brave://extensions` or `chrome://extensions` and enable Developer mode.
3. Click **Load unpacked** and choose the **audio-check** folder containing manifest.json.
4. Play a song in one Spotify Web Player tab and open **EchoFlow Audio Check**.

## Test background updates

Close the popup, skip to another song, and let it play for five seconds. Pause playback and reopen the popup after a few seconds. Last Played should show the second song. Playing YouTube alone should leave it unchanged.

## Privacy and limitations

The extension requests access to open.spotify.com and local extension storage. It keeps one tab label in the browser profile, replacing it on the next eligible update. It has no backend and sends no listening data to a portfolio. Removing the extension clears its local data.

The label comes from the browser. Audio detection can lag, and a tab title alone cannot verify a recording or reliably exclude every ad. Use a single Spotify tab. Tested manually in Brave on Windows. Chrome remains unverified.