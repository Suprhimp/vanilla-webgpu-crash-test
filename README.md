# Three.js WebGPU Normal Map Crash Test (Vanilla)

A minimal vanilla Three.js reproduction to test mobile crashes when using normal map textures with WebGPU renderer.

This project was created to reproduce [three.js issue #32447](https://github.com/mrdoob/three.js/issues/32447) without React dependencies.

## Tech Stack

- Three.js 0.181.2
- Vite

## Setup

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## What This Tests

- WebGPU renderer initialization
- Normal map texture loading and application
- `MeshStandardMaterial` with normal map in WebGPU context
- HDR environment lighting
- OrbitControls interaction

## Known Issues

- Mobile devices (tested on Galaxy Z Flip 6, Pixel 8a) crash when loading normal map textures with WebGPU
- Desktop browsers work fine
