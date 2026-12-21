# Porcini Cassette's

A complete static website with three story recordings exported from the supplied Audacity projects. No build tools or installation are needed.

## Shared-code edition

After the 2.5-second loading animation, the cassette-style unlock screen requests the shared code. A successful unlock is remembered in that browser for seven days. The footer's Lock tapes button ends the remembered session immediately.

Audio in this edition is stored as encrypted files in `assets/locked`. `unlock.js` uses the browser's standard Web Crypto API (PBKDF2-SHA-256 and AES-256-GCM) to open the files. The shared code is not included as a literal in published source. Remembered access stores derived key material on the device; use Lock tapes on a shared device. This is a browser-only access barrier, not server-enforced two-person authentication. A weak shared code is still guessable, and someone who legitimately unlocks can save the audio. Seven-day expiry depends on the browser and its clock.

The recordings were public before this edition. Deleting the old `assets/audio` directory from the current branch stops the ordinary current MP3 links, but earlier commits, copies or downloads can still contain the originals. No repository history has been rewritten.

Do not upload the old plaintext MP3 folder with this edition. This archive includes only encrypted audio. Run the site over HTTPS (GitHub Pages provides this) or a local development server; opening index.html directly as a file cannot fetch the encrypted assets.

## Latest experience changes

The stories panel now uses the same blue, green and teal cassette artwork as the main wheel. Each tape has a story title, ambience description, duration and Listen action. The introduction reads "Recorded with love and care". Ambience credits remain available in an expandable footer.

The homepage says "Pick a tape. Let it Cook" and "Made for a good night's sleep." The footer credits "Stories by: Lemons & Letters". Cassette selection uses swiping, dragging, horizontal scrolling, or the keyboard's left/right keys, with no arrow controls or counter. Motion is always enabled. The bedroom has no captions, volume slider, manual light slider, or sleep timer. Its lighting follows playback from warm light at the beginning to darkness at the ending; pausing holds the current light and starting a new story restores it.

For an existing copy with the assets already uploaded, only `index.html`, `app.js`, and `sleep-experience.css` need replacing or adding. Upload these files at the repository root and commit them. The recordings and images keep their existing paths.

## Publish on GitHub Pages

1. Sign into https://github.com and create a repository named `porcini-cassettes`.
2. For GitHub Free, choose **Public**. Enable **Add a README file** to create the `main` branch, then create the repository.
3. Extract the supplied ZIP on your computer.
4. Open the extracted folder. On the repository's **Code** tab choose **Add file > Upload files**. Drag the folder's contents into the upload area: `index.html`, the CSS and JavaScript files, `assets`, and the other included files. Upload the contents, not the outer folder or ZIP. Keep `assets/locked` and its three encrypted audio files together. Commit the changes to `main`.
5. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **main** and **/(root)**, then **Save**.
6. Wait for deployment. GitHub displays the published address in **Settings > Pages**, typically `https://YOUR-USERNAME.github.io/porcini-cassettes/`.
7. Open that address on your phone, tap each cassette, and check playback. If a browser blocks automatic playback, tap the player's Play button. Share the published website address, not the repository address.

The empty `.nojekyll` file skips Jekyll processing. If your file picker hides it, you can also create a file named `.nojekyll` in the repository with **Add file > Create new file**.

## Included recordings

| Cassette | Web audio file | Duration |
| --- | --- | --- |
| The Story of the Tired Moon | `assets/locked/tired-moon.bin` | 4:44.821 |
| Bella the Beaver and the River | `assets/locked/bella-river.bin` | 4:53.909 |
| Little Starfish Carlos | `assets/locked/starfish-carlos.bin` | 6:20.266 |

The underlying audio is stereo, 48 kHz, 192 kbps. The encrypted files are under GitHub's 25 MiB browser-upload limit. Each includes the narration and ambience mixed in the supplied project. No additional effects or ambience were layered onto these exports. The Starfish project triggered Audacity's recovery notice and was exported from its recovered last snapshot.

The shared version decrypts the included recordings after a successful unlock. It does not depend on browser uploads, IndexedDB, or ChatGPT sign-in. Relative asset paths support a GitHub project URL. Your existing ChatGPT-hosted Site is separate and has not been changed by this export.

## Access and updates

Ordinary GitHub Pages hosting is public. Sharing the link with one person does not restrict access to that person. A search-engine `noindex` instruction is included, but this is not access protection. Public repository files and audio are also downloadable.

To update a recording, re-encrypt the new audio using the same key configuration and replace the matching encrypted file. GitHub Pages redeploys the website. Keep Audacity project files as private editing originals; do not upload `.aup3` files to this repository.

## Ambience sources

- Forest: [Night Woods by widgetstudios](https://freesound.org/people/widgetstudios/sounds/532301/) — CC0.
- Rain: [Light Rain by soundrecorder7](https://freesound.org/people/soundrecorder7/sounds/167034/) — CC0.
- Waves: [Gentle Waves - Quiet Beach by amholma / Andrew Holman](https://freesound.org/people/amholma/sounds/376795/) — CC0.

## Official instructions

- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
