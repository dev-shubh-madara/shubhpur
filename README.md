# Vorane

**Vice, Outlaws, Riches And Nothing Else**

An open-world game that runs in the browser. Nothing to install.

**Play it here: https://dev-shubh-madara.github.io/shubhpur/**

You are Rudra, back home after three years. Kessler owns half the city and wants the family garage too. Take whatever work comes along, cross the bridge, and take his half instead.

## Two cities, two bridges

Old Vorane is the town you grew up in: brick blocks, the garage, the ring road. Crown Island is across the water, and it is where the money lives: glass towers, a yacht harbour, a beach, a race track, an airport, a port, a casino and a 300 metre tower with an open roof. Its east side is Eastgate: brick streets with fire escapes, town houses with front steps, office towers from the thirties, and Justice Square with the District Court.

## What you can do

- Forty story missions in four parts, each one harder than the last. It starts with a simple lift. After mission ten the phone rings, and somebody knows what really happened to your father
- Sneak past guards (the light on the floor is what they can see), defuse bombs, keep a wired car above 50 km/h, hold the garage against a small army, drive a friend to his own funeral. Not everybody makes it to the end, and the last part is best played in the dark with headphones
- Fail a mission a few times and the other side hits a little softer. The last two long ones remember how far you got
- Walk into two malls, The Galleria and the City Arcade. 38 shops with real stock on the shelves, shoppers, guards and escalators. Buy clothes, food, armour and gear
- Go out at night: Voltage, next to the garage, and Nocturne on the island. DJ, light show, bar, a stage act, and a dance floor where you can ask somebody to dance for $500. Tap Space on the beat to dance well
- Become somebody else. Press L and buy Adrian Cross, Zayn Kord or the Boss. The rich ones walk like they own the street. The Boss costs $10 and lasts until you close the game: a private jet you can fly, five bodyguards, an Ignis, a Falke GT and every gun with 999 rounds
- Push the police to three stars as the Boss and his army turns up: 100 guards, 20 tanks and 10 planes. They fight until the stars are gone
- The Aegis, his war car. It drives, it flies at 800 km/h, it cannot be wrecked, and it carries 100,000 rounds and 10,000 homing missiles. Press T inside it to start a tank war: 10,000 enemy tanks, about twenty on the map at a time
- Buy a home: a loft in the old town, a villa by the shore, or a penthouse 48 metres above the island
- Five women live around the city, and each has her own taste. Talk, bring flowers, go to dinner. The first time you ask, one in ten says yes, after that it is six in ten. Love and trust grow, she kisses you only if she wants to as well, and with enough trust and a home there is a wedding at sunset. You choose what she wears
- Take her to a club and dance with her, free of charge
- See a second woman behind her back, if you dare. Every evening out makes your partner more suspicious, and presents and time with her calm her down. If a girlfriend finds out, she leaves. If your wife finds out, she divorces you: you get ten minutes to appear at the District Court, and the judge gives her sixty percent of your cash, cars and homes. Do not show up and it happens anyway, with the police on your back
- Get in and out of cars like a person: walk round to the door, pull the handle, one foot in, sit, shut it. Your partner uses the other door, and a driver you throw out climbs out first
- Pick pockets. Come up behind somebody, stay out of their sight (it is drawn on the floor), hold E and let go when the thing you want slides into the frame. Lift clean several times in a row and it pays more. Silk, in the arcade shop, buys what you find
- Seven vehicles to own, from a tiny city car to a V10, plus two you have to steal
- Wanted level: patrol cars first, armoured trucks with rifle squads at three stars, tanks at four, fighter jets at five
- Crashes that leave marks: metal bends where it was hit, glass cracks and falls out, wheels and panels come off, cars roll over, burn and explode
- Take the lift up The Needle and glide off the roof, ride the Crown Wheel, set a lap time, hit the stunt ramps, play the slots
- Fight with your hands, or buy guns at Brass & Barrel near the garage
- Clear five gang hideouts for cash, carry passengers in a Tuk, find 12 brass kettles
- Rain showers, wet streets with real reflections, day and night

Progress is saved in your browser.

The first load is about 59 MB, and the malls, homes and extra characters add about 19 MB in the background. The Aegis is another 3 MB, and only the Boss downloads it. The browser keeps the files, so it opens much faster after that.

## Controls

| Key | Action |
| --- | --- |
| W A S D | Walk and drive |
| Mouse | Look around, left click to punch or shoot |
| Right click | Aim, or block with bare hands |
| F | Kick |
| Tab | Hold for the weapon wheel, 1 to 7 also work |
| Shift | Sprint |
| Space | Jump, dodge in a fight, handbrake in a vehicle |
| E | Enter, leave, talk, use. Hold it behind somebody in a mall to pick a pocket |
| M | Map. Scroll to zoom, drag to move, click to set a route |
| T | Take passengers in the Tuk |
| L | Characters, homes and love |
| Q / E | Change page while the menu is open |
| Ctrl + H | Type a code: `ungold`, `godmode`, `savecops`, `night`, `day`, `aegis` |
| G | Call your own vehicle |
| H / B | Horn / look back |
| R | Reload, radio in a vehicle |
| C | Camera distance |
| Enter | Skip talking |
| Esc | Pause |

Gamepads work too, and touch buttons appear on phones. A laptop or PC is the best way to play.

`godmode` lasts five minutes. `savecops` is a bribe: seven times out of ten nothing happens, otherwise you lose one star.

In the jet: hold W to take off, point the mouse where you want to go, S slows down, Shift is the boost, F jumps out with a glider.

In the Aegis: F switches between driving and flying. Mouse to aim and steer, left click for the cannons, hold right click or K for missiles. W faster, S slower, Shift boost, Space up, X down. E lands it and lets you out.

## Run it on your own machine

The game loads its files over HTTP, so start a small server in this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000

Graphics is set to automatic and adjusts itself to your machine. If it still feels slow, pick a lower level in the settings, or run the FPS test there to see real numbers.

## How it is put together

Plain JavaScript modules and [three.js](https://threejs.org), with no build step. The cities, malls, vehicles and guns were modelled in Blender, and the light inside the malls, homes and courtroom was baked there too. The loading screens and the pictures in the menus are Blender renders, and the map is the city itself photographed from above. The people are MakeHuman bodies moved by real motion recordings. Everything is packed into the `data` folder.

| File | What it does |
| --- | --- |
| `src/world.js` | Loads and draws both cities, ground height, floors and walls |
| `src/roads.js` | Road network, lanes and GPS routes |
| `src/vehicle.js`, `src/wreck.js` | Driving, collisions, dents, loose parts and rollovers |
| `src/traffic.js` | Traffic and parked cars |
| `src/people.js`, `src/player.js` | Pedestrians, Rudra and the camera |
| `src/rig.js` | Skeletons: walking, blending, falling, getting up |
| `src/combat.js` | Punches, bullets and how enemies fight |
| `src/arms.js`, `src/armoury.js` | Weapon wheel, crosshair and the gun shop |
| `src/mall.js` | The two malls: shoppers, guards, shops and pickpocketing |
| `src/fun.js` | The Needle, the glider, the wheel, the race track, stunts and slots |
| `src/board.js` | Getting in and out of vehicles |
| `src/affair.js` | Suspicion, divorce and the courtroom |
| `src/police.js`, `src/heavy.js` | Wanted level, tanks, jets and explosions |
| `src/army.js` | The Boss's army, the Aegis and the tank war |
| `src/gangs.js` | Gang hideouts |
| `src/missions.js` | The first ten missions, taxi fares and collectibles |
| `src/chapter2.js` | Missions 11 to 40 and the ending |
| `src/dread.js` | Guards, sieges, hunters, bombs and the people who only move when you look away |
| `src/shade.js`, `src/look.js` | Surfaces, sun, sky, rain, street lights, smoke and fire |
| `src/batch.js` | Draws thousands of objects in a few hundred calls |
| `src/grass.js` | Grass around the player |
| `src/post.js` | Reflections, contact shading, glow, sun rays, motion blur and colour |
| `src/hud.js`, `src/citymap.js` | Screen display, speedometer and the street map |
| `src/audio.js` | Engine, horn, radio and effects |

## Credits

- [three.js](https://threejs.org), MIT licence
- Surface textures, skies, furniture and plants from [Poly Haven](https://polyhaven.com), CC0
- Aircraft shapes from the free-game-assets aircraft pack, CC0
- Trees grown with [ez-tree](https://github.com/dgreenheck/ez-tree) by Daniel Greenheck, including its leaf photos, MIT licence
- Bodies, clothes and skins from [MakeHuman](http://www.makehumancommunity.org), CC0
- The motion data used in this project was obtained from [mocap.cs.cmu.edu](http://mocap.cs.cmu.edu). The database was created with funding from NSF EIA-0196217
- Syncopate (the logo), Barlow and Teko fonts, SIL Open Font License. The shop signs also use Bodoni Moda, Cinzel, Jost, Italiana, Monoton, Oswald, Playfair Display, Unica One and Michroma, same licence

The licence texts are in `licenses`.
