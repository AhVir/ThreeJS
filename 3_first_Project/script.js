import * as THREE from 'three'

// Fetching the canvas
const myCanvas = document.querySelector('canvas.webgl');


// Scene
const scene = new THREE.Scene();

// Object 
const geometry = new THREE.BoxGeometry(1,1,1);

// Material
const material = new THREE.MeshBasicMaterial({
    color: 'red',
    wireframe: true
});

// Mesh = Object + Material
const mesh = new THREE.Mesh(geometry,material);

scene.add(mesh);


// Camera
const sizes = {
    width: 800,
    height: 600
};

const camera = new THREE.PerspectiveCamera(75,sizes.width / sizes.height);
camera.position.z = +5;
scene.add(camera);


// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: myCanvas
});

renderer.setSize(sizes.width,sizes.height);

renderer.render(scene,camera);