import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// =====================
// FIGURA 1 
// =====================
const shape = new THREE.Shape();
const x = -2.5;
const y = -5;

shape.moveTo(x + 2.5, y + 2.5);
shape.bezierCurveTo(x + 2.5, y + 2.5, x + 2, y, x, y);
shape.bezierCurveTo(x - 3, y, x - 3, y + 3.5, x - 3, y + 3.5);
shape.bezierCurveTo(x - 3, y + 5.5, x - 1.5, y + 7.7, x + 2.5, y + 9.5);
shape.bezierCurveTo(x + 6, y + 7.7, x + 8, y + 4.5, x + 8, y + 3.5);
shape.bezierCurveTo(x + 8, y + 3.5, x + 8, y, x + 5, y);
shape.bezierCurveTo(x + 3.5, y, x + 2.5, y + 2.5, x + 2.5, y + 2.5);

const extrudeSettings = {
  steps: 2,
  depth: 2,
  bevelEnabled: true,
  bevelThickness: 1,
  bevelSize: 1,
  bevelSegments: 2,
};

const geometry1 = new THREE.ExtrudeGeometry(shape, extrudeSettings);
const material1 = new THREE.MeshStandardMaterial({ color: 0xff0000 });

const figura1 = new THREE.Mesh(geometry1, material1);
figura1.position.x = -10; // izquierda
scene.add(figura1);

// =====================
// FIGURA 2 
// =====================
const geometry2 = new THREE.TorusKnotGeometry(3.5, 1.5, 64, 8, 2, 3);
const material2 = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const figura2 = new THREE.Mesh(geometry2, material2);
figura2.position.x = 0;
scene.add(figura2);

// =====================
// FIGURA 3 
// =====================
const geometry3 = new THREE.SphereGeometry(4, 32, 32);
const material3 = new THREE.MeshStandardMaterial({ color: 0x0000ff });
const figura3 = new THREE.Mesh(geometry3, material3);
figura3.position.x = 10;
scene.add(figura3);

// =====================
// LUZ
// =====================
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(-10, 5, 8);
scene.add(directionalLight);

// Cámara
camera.position.z = 20;

// =====================
// ANIMACIÓN
// =====================
function animate() {
    figura1.rotation.x += 0.01;
    figura1.rotation.y += 0.01;

    figura2.rotation.x += 0.01;
    figura2.rotation.y += 0.01;

    figura3.rotation.x += 0.01;
    figura3.rotation.y += 0.01;

    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);