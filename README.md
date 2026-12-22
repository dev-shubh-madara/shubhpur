# Shubhpur

An open-world driving game set in an Indian city, and it runs in the browser. Nothing to install.

**Play it here: https://dev-shubh-madara.github.io/shubhpur/**

You are Rudra, back in Shubhpur after three years. Bhau wants the family garage, so you take whatever work comes along until you can pay him off, or stop him.

## What you can do

- Drive six vehicles: a hatchback, a tiny city car, a sports sedan, a supercar, a superbike and an auto
- Play six story missions, from a simple pickup to a ring road race and a final chase
- Get chased by the police, with up to five stars
- Repair, repaint, upgrade and buy vehicles in the garage
- Carry passengers in the auto for money
- Find 12 brass kettles hidden around the city

Traffic keeps left, signals work, trees move in the wind, and the city goes from day to night. Progress is saved in your browser.

The first load is about 29 MB, so give it a moment on a slow connection. The browser keeps the files, and it opens much faster after that.

## Controls

| Key | Action |
| --- | --- |
| W A S D | Walk and drive |
| Mouse | Look around, click to punch |
| Shift | Sprint |
| Space | Jump, handbrake in a vehicle |
| E | Enter, leave, talk |
| M | Map, click it to set a route |
| T | Take passengers in the auto |
| G | Call your own vehicle |
| H / B | Horn / look back |
| R | Radio |
| C | Camera distance |
| Enter | Skip talking |
| Esc | Pause |

Gamepads work too, and touch buttons appear on phones. A laptop or PC is the best way to play.

## Run it on your own machine

The game loads its files over HTTP, so start a small server in this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000

Graphics is set to automatic and adjusts itself to your machine. If it still feels slow, pick a lower level in the settings, or run the FPS test there to see real numbers.

## How it is put together

Plain JavaScript modules and [three.js](https://threejs.org), with no build step. The city, vehicles and people were modelled in Blender and packed into the `data` folder.

| File | What it does |
| --- | --- |
| `src/world.js` | Loads and draws the city, ground height, walls |
| `src/roads.js` | Road network, lanes and GPS routes |
| `src/vehicle.js` | Driving, damage and car collisions |
| `src/traffic.js` | Traffic and parked cars |
| `src/people.js`, `src/player.js` | Pedestrians, Rudra and the camera |
| `src/police.js` | Wanted level and chases |
| `src/missions.js` | Story, taxi fares and collectibles |
| `src/shade.js`, `src/look.js` | Surfaces, sun, sky, street lights, smoke |
| `src/batch.js` | Draws thousands of objects in a few hundred calls |
| `src/grass.js` | Grass around the player |
| `src/post.js` | Contact shading, glow, sun rays and colour |
| `src/hud.js`, `src/citymap.js` | Screen display, speedometer and the street map |
| `src/audio.js` | Engine, horn, radio and effects |

## Credits

- [three.js](https://threejs.org), MIT licence
- Surface textures and skies from [Poly Haven](https://polyhaven.com), CC0
- Trees grown with [ez-tree](https://github.com/dgreenheck/ez-tree) by Daniel Greenheck, including its leaf photos, MIT licence
- Barlow, Teko and Hind fonts, SIL Open Font License

The licence texts are in `licenses`.
