# Demo Music

A modern music discovery homepage built with React, Vite, Three.js and React Three Fiber. The experience includes an animated 3D sound orb, responsive navigation, mood playlists, searchable tracks, likes, and a working audio preview player.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Tech stack

- React + Vite
- Three.js with `@react-three/fiber` and `@react-three/drei`
- Lucide React icons
- Responsive CSS

## Notes

- The audio player uses externally hosted SoundHelix demo audio files. Replace the `audio` URLs in `src/data.js` with audio you own or are licensed to stream before launching a public service.
- Playlist and track artwork are loaded from Unsplash image URLs.
- This is a front-end demo. Authentication, persistent user libraries, recommendations, and a production music catalogue are not connected.
