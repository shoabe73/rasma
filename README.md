# Rasma (رسمة)

A learn-to-draw app for pencil and paper. Lessons are animated, step by step.

- **Playground:** picks, suggestions and every drawing
- **Learn:** a lesson map for Animals, Anime, Characters, Cute objects and Nature
- **Journal:** photos of finished drawings
- **Build your character:** design a face with sliders, then learn to draw it

## Run it

There is no build step. Serve the folder and open the address it prints:

```
python3 -m http.server 8000
```

## Files

- `index.html`: the whole app (styles, drawings and code)
- `local.js`: keeps progress and photos in the browser when the app runs outside Claude

## Good to know

- The live camera needs an https address (or localhost). Elsewhere the phone's own camera opens.
- Progress and photos stay in one browser on one device. Clearing browser data removes them.
- AI feedback on drawings works only in the version hosted in Claude.
- Fonts load from Google Fonts, with fallbacks when offline.

Designed by Dr. Wael Shoabe • Built with Claude
