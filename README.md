# Porcini Cassette's

A complete static website with three story recordings exported from the supplied Audacity projects. No build tools or installation are needed.

## Latest experience changes

The homepage says "Pick a tape. Let it Cook" and "Made for a good night's sleep." The footer credits "Stories by: Lemons & Letters". Cassette selection uses swiping, dragging, horizontal scrolling, or the keyboard's left/right keys, with no arrow controls or counter. Motion is always enabled. The bedroom has no captions, volume slider, manual light slider, or sleep timer. Its lighting follows playback from warm light at the beginning to darkness at the ending; pausing holds the current light and starting a new story restores it.

For an existing copy with the assets already uploaded, only `index.html`, `app.js`, and `sleep-experience.css` need replacing or adding. Upload these files at the repository root and commit them. The recordings and images keep their existing paths.

## Publish on GitHub Pages

1. Sign into https://github.com and create a repository named `porcini-cassettes`.
2. For GitHub Free, choose **Public**. Enable **Add a README file** to create the `main` branch, then create the repository.
3. Extract the supplied ZIP on your computer.
4. Open the extracted folder. On the repository's **Code** tab choose **Add file > Upload files**. Drag the folder's contents into the upload area: `index.html`, the CSS and JavaScript files, `assets`, and the other included files. Upload the contents, not the outer folder or ZIP. Keep `assets/audio` and its three MP3 files together. Commit the changes to `main`.
5. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **main** and **/(root)**, then **Save**.
6. Wait for deployment. GitHub displays the published address in **Settings > Pages**, typically `https://YOUR-USERNAME.github.io/porcini-cassettes/`.
7. Open that address on your phone, tap each cassette, and check playback. If a browser blocks automatic playback, tap the player's Play button. Share the published website address, not the repository address.

The empty `.nojekyll` file skips Jekyll processing. If your file picker hides it, you can also create a file named `.nojekyll` in the repository with **Add file > Create new file**.

## Included recordings

| Cassette | Web audio file | Duration |
| --- | --- | --- |
| The Story of the Tired Moon | `assets/audio/tired-moon.mp3` | 4:44.821 |
| Bella the Beaver and the River | `assets/audio/bella-river.mp3` | 4:53.909 |
| Little Starfish Carlos | `assets/audio/starfish-carlos.mp3` | 6:20.266 |

All MP3 files are stereo, 48 kHz, 192 kbps and under GitHub's 25 MiB browser-upload limit. Each includes the narration and ambience mixed in the supplied project. No additional effects or ambience were layered onto these exports. The Starfish project triggered Audacity's recovery notice and was exported from its recovered last snapshot.

The shared version plays the included recordings directly. It does not depend on browser uploads, IndexedDB, or ChatGPT sign-in. Relative asset paths support a GitHub project URL. Your existing ChatGPT-hosted Site is separate and has not been changed by this export.

## Access and updates

Ordinary GitHub Pages hosting is public. Sharing the link with one person does not restrict access to that person. A search-engine `noindex` instruction is included, but this is not access protection. Public repository files and audio are also downloadable.

To update a recording, replace its MP3 at the same path and commit the change. GitHub Pages redeploys the website. Keep Audacity project files as private editing originals; do not upload `.aup3` files to this repository.

## Ambience sources

- Forest: [Night Woods by widgetstudios](https://freesound.org/people/widgetstudios/sounds/532301/) — CC0.
- Rain: [Light Rain by soundrecorder7](https://freesound.org/people/soundrecorder7/sounds/167034/) — CC0.
- Waves: [Gentle Waves - Quiet Beach by amholma / Andrew Holman](https://freesound.org/people/amholma/sounds/376795/) — CC0.

## Official instructions

- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
