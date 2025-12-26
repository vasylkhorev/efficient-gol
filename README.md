# Efficient Game of Life Rendering in the Browser

Collection of small, runnable browser demos comparing different CPU and GPU
rendering techniques for large Conway’s Game of Life simulations.

These demos accompany the blog post:  
👉 https://fuzzylife.netlify.app/blog/efficient-rendering-game-of-life

---

## Demos

- **index1-full-redrawn.html** – Naive Canvas 2D full redraw (baseline)
- **index2-dirty-rectangles.html** – Dirty rectangles optimization
- **index3-vis-region-rendering.html** – Visible region rendering
- **index4-static-web-workers.html** – Single Web Worker simulation
- **index5-static-web-workers-n.html** – Multi-worker with copied buffers
- **index6-sharedarray-multiworker.html** – SharedArrayBuffer multi-worker
- **index7-static-image-data.html** – ImageData push rendering
- **index8-sharedarray-multiworker-imagedata.html** – SAB + ImageData hybrid
- **index9-gpu-webgl.html** – WebGL2 GPU implementation

---

## Running

```bash
npm install
node server.js
