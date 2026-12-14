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

The extension reads open.spotify.com and keeps the latest tab label and its matching track ID in local extension storage. On www.sravansurya.in and localhost port 3000 it inserts that label into the portfolio widget in this browser only. The label is visible to scripts on the page. The extension has no backend. The widget is hidden below 1024 pixels and in private windows. Removing the extension clears its local data.

Reload EchoFlow and refresh Spotify and the portfolio after updating. The portfolio opens the track link from the player when available, otherwise it searches Spotify for the tab label. The label comes from the browser. Audio detection can lag, and a tab title alone cannot verify a recording or reliably exclude every ad. Use a single Spotify tab. Tested manually in Brave on Windows. Chrome remains unverified.