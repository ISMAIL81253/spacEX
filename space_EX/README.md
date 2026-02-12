# 3D Solar System Simulation

A fully interactive 3D solar system simulation built with Three.js featuring realistic orbital mechanics, planetary scales, and moons.

## Features

- 🪐 **8 Planets** with realistic orbital speeds and distances
- 🌙 **Moons** for Earth, Mars, Jupiter, and Saturn
- 💫 **Starfield background** for immersion
- ⭐ **Dynamic lighting** from the Sun
- 🎯 **Saturn's rings** with realistic appearance
- 🎮 **Interactive controls** for camera movement
- ⏱️ **Adjustable simulation speed** (0.1x to 5x)
- ⏸️ **Pause/Resume** functionality
- 🎨 **Realistic colors** for each celestial body

## How to Use

1. **Open in Browser**: Open `index.html` in your web browser
2. **Camera Controls**:
   - **Drag mouse**: Rotate view around the solar system
   - **Scroll wheel**: Zoom in and out
   - **Space bar**: Pause/Resume simulation
3. **UI Controls**:
   - Adjust speed slider to change simulation speed (0.1x - 5x)
   - Check "Pause" to pause the simulation
   - Click on planets to focus the camera on them

## File Structure

```
space_EX/
├── index.html          # Main HTML file with UI
├── solar-system.js     # Three.js simulation logic
└── README.md          # This file
```

## Technologies Used

- **Three.js**: 3D graphics library for WebGL rendering
- **HTML5 Canvas**: For rendering graphics
- **JavaScript**: Simulation logic and interactions

## Celestial Bodies Included

| Planet | Size | Color | Moons |
|--------|------|-------|-------|
| Mercury | 3.8 | Gray | - |
| Venus | 9.5 | Yellow | - |
| Earth | 10 | Blue | Moon |
| Mars | 5.3 | Red | Phobos, Deimos |
| Jupiter | 25 | Brown/Orange | Io, Europa, Ganymede, Callisto |
| Saturn | 21 | Tan | Titan, Rhea |
| Uranus | 15.5 | Cyan | - |
| Neptune | 15 | Blue | - |

## Notes

- Orbital speeds and distances are scaled for visualization (not to real scale)
- Planetary sizes are also proportionally adjusted for visibility
- All orbital mechanics follow Kepler's laws at a simplified level

## Browser Compatibility

Works best in modern browsers that support WebGL:
- Chrome/Edge 60+
- Firefox 55+
- Safari 11+

Enjoy exploring the solar system! 🚀
