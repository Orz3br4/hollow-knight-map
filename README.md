# Hollow Knight Interactive Map

An interactive map for finding items, characters and bosses in Hollow Knight, and for tracking your own collection progress.

**Live map:** https://orz3br4.github.io/hollow-knight-map/

## Features

- Search by name in the selected language or in English, then jump straight to the marker
- Filter by category and area
- Mark items as completed, with progress export and import
- Zoom in to see the real room geometry, including hidden rooms the in-game map does not draw
- Share a link to any marker

## Languages

The map supports every language the game does: English, French, German, Spanish, Italian, Brazilian Portuguese, Russian, Japanese, Korean, Simplified Chinese and Traditional Chinese.

It follows the browser language on the first visit. Use the language menu to change it, or add `?lang=` to the address, for example `?lang=ja`.

Item, character and area names use the game's official translations wherever one exists. The interface, the location notes and a few descriptive names (such as "Breakable wall") were translated for this project. Corrections are welcome.

## Data

- Marker positions and room geometry were calculated from the scene files of game version 1.5.
- Shop prices come from the game data. Location notes were written for this project and have not all been checked in game.

| File | Contents |
| --- | --- |
| `data/markers.json` | Markers, with name, note and area stored as indexes into the language files |
| `data/terrain.json` | Room geometry |
| `data/i18n/<language>.json` | Interface text, names, notes and areas for one language |

Coordinates are map units with the origin at the top left.

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000

## Copyright

This is an unofficial, non-commercial fan project and is not affiliated with Team Cherry. The Hollow Knight name, map art, official translations and other game assets belong to Team Cherry.
