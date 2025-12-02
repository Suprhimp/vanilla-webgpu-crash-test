import * as THREE from 'three/webgpu';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

const NORMAL_MAP_URL = 'https://bktupvlyzwkyyafcocnt.supabase.co/storage/v1/object/public/vivar/textures/chiffonnier/Plane_normal_PBR_Normal.png';

let camera, scene, renderer, controls;
let cube;

const statusEl = document.getElementById('status');

function updateStatus(text) {
  statusEl.textContent = text;
  console.log(text);
}

async function init() {
  updateStatus('Creating scene...');

  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x222222);

  // Camera
  camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 4);

  // WebGPU Renderer
  updateStatus('Initializing WebGPU renderer...');

  renderer = new THREE.WebGPURenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  document.body.appendChild(renderer.domElement);

  try {
    await renderer.init();
    updateStatus('WebGPU initialized successfully');
  } catch (error) {
    updateStatus(`WebGPU init failed: ${error.message}`);
    console.error(error);
    return;
  }

  // Controls
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  // Environment (HDR)
  updateStatus('Loading environment...');
  const rgbeLoader = new RGBELoader();
  rgbeLoader.load(
    'https://threejs.org/examples/textures/equirectangular/royal_esplanade_1k.hdr',
    (texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      updateStatus('Environment loaded');
    }
  );

  // Load normal map and create cube
  updateStatus('Loading normal map texture...');

  const textureLoader = new THREE.TextureLoader();

  textureLoader.load(
    NORMAL_MAP_URL,
    (normalMap) => {
      updateStatus('Normal map loaded, creating material...');

      // Configure normal map
      normalMap.wrapS = THREE.RepeatWrapping;
      normalMap.wrapT = THREE.RepeatWrapping;

      // Create material with normal map
      const material = new THREE.MeshStandardMaterial({
        color: 0x8888ff,
        metalness: 0.3,
        roughness: 0.5,
        normalMap: normalMap,
        normalScale: new THREE.Vector2(1, 1)
      });

      // Create cube geometry
      const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);

      // Cube mesh
      cube = new THREE.Mesh(geometry, material);
      scene.add(cube);

      updateStatus('Scene ready - Normal map applied');
    },
    (progress) => {
      if (progress.total > 0) {
        const percent = Math.round((progress.loaded / progress.total) * 100);
        updateStatus(`Loading normal map: ${percent}%`);
      }
    },
    (error) => {
      updateStatus(`Failed to load normal map: ${error.message}`);
      console.error(error);
    }
  );

  // Handle resize
  window.addEventListener('resize', onWindowResize);

  // Start animation
  animate();
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
  requestAnimationFrame(animate);

  if (cube) {
    cube.rotation.y += 0.005;
  }

  controls.update();
  renderer.render(scene, camera);
}

// Check WebGPU support
if (!navigator.gpu) {
  updateStatus('WebGPU is not supported in this browser');
} else {
  init().catch((error) => {
    updateStatus(`Initialization error: ${error.message}`);
    console.error(error);
  });
}
