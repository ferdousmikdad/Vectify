# Vectify – Image to Vector Figma Plugin

Convert raster images (PNG, JPG, WebP) into editable vector paths directly inside Figma — fully offline, no external APIs, no paid services.

## File Structure

```
Vectify/
├── manifest.json   # Figma plugin manifest
├── code.js         # Plugin main thread (Figma API calls)
├── ui.html         # Plugin UI + tracing engine (self-contained)
└── README.md
```

## How to Run Locally in Figma

1. **Open Figma Desktop** (the browser version does not support local plugin development).

2. Go to **Plugins → Development → Import plugin from manifest…**

3. Select the `manifest.json` file inside this folder.

4. The plugin will appear under **Plugins → Development → Vectify**.

5. Click it to launch.

## Usage

| Step | Action |
|------|--------|
| 1 | Click the drop zone (or drag an image onto it) to upload a PNG/JPG/WebP |
| 2 | Adjust the sliders to your liking (see below) |
| 3 | Click **Trace Image** |
| 4 | The traced vector is inserted on the current Figma page, selected and centered in the viewport |

## Controls

| Control | Range | Effect |
|---------|-------|--------|
| **Threshold** | 1 – 254 | Luminance cutoff. Pixels darker than this become foreground. Lower = fewer dark areas traced. |
| **Smoothing** | 0.00 – 1.00 | Catmull-Rom tension for bezier curve fitting. 0 = sharp polylines, ~0.4 = natural curves. |
| **Simplify** | 0.1 – 8.0 | Ramer-Douglas-Peucker tolerance in pixels. Higher = fewer points, blockier result. |
| **Max Size** | 128 – 1024 | Downsample large images to this dimension before tracing (performance). |
| **Invert colors** | toggle | Swap foreground/background (useful for dark-background images). |

## Algorithm Overview

```
Image → Canvas.getImageData()
      → Luminance + Alpha → binary bitmap (threshold)
      → Marching Squares  → raw contour line segments
      → Segment stitching → closed polygon loops
      → Ramer-Douglas-Peucker simplification
      → Catmull-Rom → Cubic Bezier smoothing
      → SVG <path d="…" fill-rule="evenodd"/>
      → figma.createNodeFromSvg()  →  Figma FrameNode
```

All processing runs in the plugin's UI iframe — **zero network requests, zero backend**.

## Tips

- For logos or icons: use **Threshold ~128**, **Smoothing ~0.4**, **Simplify ~1.5**.
- For line art: reduce **Smoothing** to 0 and lower **Simplify** to 0.5–1.0.
- For photos: increase **Threshold** and **Simplify** to keep only strong shapes.
- The **Invert colors** toggle is useful for white-on-dark artwork.
- After insertion the node is selected — press **Cmd+Shift+G** (Mac) to ungroup and edit individual paths.

## Requirements

- Figma Desktop app (any recent version)
- No internet connection required after the plugin is imported
