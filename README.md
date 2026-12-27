# Rasma (رسمة)

A learn-to-draw app for pencil and paper. Lessons are animated, step by step.

- **Playground:** picks, suggestions and every drawing
- **Learn:** a lesson map for Animals, Anime, Characters, Cute objects, Nature and Advanced
- **Tips & Tricks:** six short lessons that each teach one trick, such as shading or perspective
- **Journal:** photos of finished drawings
- **Voice:** each step is read aloud by a recorded, playful voice, in easy English with a small joke on most steps. The words and the joke are written on screen, and each word lights up as it is spoken
- **Check:** photograph the page and compare its lines with the lesson, on the device
- **Mix and Match:** swipe a head, body and legs into one of 512 characters, then learn to draw it
- **Build your character:** design a face with sliders, then learn to draw it

## Run it

There is no build step. Serve the folder and open the address it prints:

```
python3 -m http.server 8000
```

## Files

- `index.html`: the whole app (styles, drawings and code)
- `advanced.js`: the Advanced lessons (eight realistic drawings, such as a lion, an eagle and an old street), stored in a packed form
- `tips.js`: the Tips & Tricks lessons, stored in the same packed form
- `voice.js`: where each step starts in the recordings, its joke, and when each word is spoken. `voice/` holds one sound file per lesson, made with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). If a step's sentence is changed, that step is read by the device's own voice until it is recorded again
- `local.js`: keeps progress and photos in the browser when the app runs outside Claude
- `sw.js`: saves the app on the device so it opens offline
- `fonts.css`: the fonts, stored inside the file
- `manifest.json`, `icon-180.png`, `icon-512.png`: name and icon for the Home Screen

## Good to know

- The live camera needs an https address (or localhost). Elsewhere the phone's own camera opens.
- Progress and photos stay in one browser on one device. Clearing browser data removes them.
- AI feedback on drawings works only in the version hosted in Claude.
- After the first visit online, everything works offline. The recorded voices (about 20 MB) finish downloading in the background a little later.
- The Home Screen app and Safari keep separate progress and photos on iPhone.

Designed by Dr. Wael Shoabe • Built with Claude
