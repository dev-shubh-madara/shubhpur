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

Traffic keeps left, signals work, and the city goes from day to night. Progress is saved in your browser.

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

If it feels slow, change Graphics in the settings, or run the FPS test there.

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
| `src/look.js`, `src/audio.js` | Sky, lights, smoke and sound |

## Credits

three.js is under the MIT licence. The Teko and Hind fonts are under the SIL Open Font License. The licence texts are in `licenses`.
