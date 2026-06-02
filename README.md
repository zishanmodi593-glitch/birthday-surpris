# Birthday Surprise Website

Open `index.html` in a browser to view the surprise website. It works offline because it uses plain HTML, CSS, JavaScript, local placeholder images, and generated sound effects.

## Folder Structure

- `index.html` holds the page layout and screen sections.
- `css/styles.css` controls colors, layout, animations, and mobile styling.
- `js/script.js` controls the tap-by-tap surprise flow, background music, video moments, confetti, particles, chimes, gift box, and fireworks.
- `assets/images` contains placeholder photos you can replace later.
- `assets/audio` is ready for optional sound files.
- `assets/videos` is ready for optional video files.

## Customize

- Replace messages by editing the `surprises` array near the top of `js/script.js`.
- Replace images by putting your own files in `assets/images`, then updating the image paths in `js/script.js`.
- Replace the final message by editing the final screen text in `index.html`.
- Change colors by editing the variables at the top of `css/styles.css`.
- Add background music by placing files in `assets/audio`, then adding paths like `music: "assets/audio/memory-1.mp3"` to each surprise in `js/script.js`.
- Add a video by placing an `.mp4` file in `assets/videos`, then setting a video surprise to `video: "assets/videos/your-video.mp4"`.
- Add gift or finale music by editing `giftMusic` and `finaleMusic` near the top of `js/script.js`.

## Free GitHub Pages Hosting

1. Create a new GitHub repository.
2. Upload everything inside this folder.
3. In GitHub, open the repository settings.
4. Go to Pages.
5. Choose the `main` branch and the root folder.
6. Save, then wait for GitHub to publish the site URL.
