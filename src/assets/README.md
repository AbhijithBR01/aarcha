# 📷 Your photos & 🎵 your song go here

## Photos
1. Drop your image files into `src/assets/photos/`
   (create the folder if it doesn't exist).
2. Open `src/data/data.js` and point to them, e.g.:

   ```js
   // Timeline milestone
   { title: 'First Date', photo: '/src/assets/photos/first-date.jpg', ... }

   // Gallery slot
   { id: 1, src: '/src/assets/photos/us-beach.jpg', caption: 'Our beach day' }
   ```

Any slot left as an empty string (`''`) simply shows a pretty gradient
placeholder — so the site looks great even before you add a single photo.

## Music
1. Drop an `.mp3` into `src/assets/` (e.g. `our-song.mp3`).
2. In `src/data/data.js` set:

   ```js
   export const music = {
     src: '/src/assets/our-song.mp3',
     title: 'Our Song',
     artist: 'For Aarcha, with love',
   }
   ```
