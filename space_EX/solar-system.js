// ============================================
// EXACT SOLAR SYSTEM - SUN + 8 PLANETS
// ============================================

// ============================================
// 3D SOLAR SYSTEM - PLANETS ORBITING THE SUN
// ============================================

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000011);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

camera.position.set(0, 400, 700);
camera.lookAt(0, 0, 0);

// ============================================
// STARFIELD
// ============================================
const starsGeometry = new THREE.BufferGeometry();
const starCount = 3000;
const positions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 10000;
    positions[i + 1] = (Math.random() - 0.5) * 10000;
    positions[i + 2] = (Math.random() - 0.5) * 10000;
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 4 });
const starfield = new THREE.Points(starsGeometry, starsMaterial);
scene.add(starfield);

// ============================================
// LIGHTING
// ============================================
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

// Sun light uses a hotter red-yellowish color for a blazing look
const sunLight = new THREE.PointLight(0xFF6A00, 3, 2000);
sunLight.position.set(0, 0, 0);
sunLight.castShadow = true;
scene.add(sunLight);

// ============================================
// PLANETS DATA - WITH MASS-BASED PHYSICS
// ============================================
const planetsData = [
    {
        name: 'Sun',
        radius: 30,
        color: 0xFF6A00, // hot blazing red-yellowish
        orbitRadius: 0,
        orbitSpeed: 0,
        rotationSpeed: 0.01,
        isSun: true
    },
    {
        name: 'Mercury',
        radius: 3.8,
        color: 0x8C7853,
        orbitRadius: 70,
        orbitSpeed: 0.04,
        eccentricity: 0.2056,
        rotationSpeed: 0.0001
    },
    {
        name: 'Venus',
        radius: 9.5,
        color: 0xFFC649,
        orbitRadius: 110,
        orbitSpeed: 0.015,
        eccentricity: 0.0068,
        rotationSpeed: -0.00003
    },
    {
        name: 'Earth',
        radius: 10,
        color: 0x4DA6FF,
        orbitRadius: 160,
        orbitSpeed: 0.01,
        eccentricity: 0.0167,
        rotationSpeed: 0.008
    },
    {
        name: 'Mars',
        radius: 5.3,
        color: 0xFF6B3D,
        orbitRadius: 220,
        orbitSpeed: 0.008,
        eccentricity: 0.0934,
        rotationSpeed: 0.0078
    },
    {
        name: 'Jupiter',
        radius: 28,
        color: 0xC88B3A,
        orbitRadius: 340,
        orbitSpeed: 0.003,
        eccentricity: 0.0489,
        rotationSpeed: 0.0192,
        hasAtmosphere: true
    },
    {
        name: 'Saturn',
        radius: 24,
        color: 0xFAD5A5,
        orbitRadius: 460,
        orbitSpeed: 0.001,
        eccentricity: 0.0565,
        rotationSpeed: 0.018,
        hasRings: true
    },
    {
        name: 'Uranus',
        radius: 16,
        color: 0x4FD0E7,
        orbitRadius: 580,
        orbitSpeed: 0.0004,
        eccentricity: 0.0457,
        rotationSpeed: 0.011,
        hasAtmosphere: true
    },
    {
        name: 'Neptune',
        radius: 15.5,
        color: 0x4166F5,
        orbitRadius: 700,
        orbitSpeed: 0.0001,
        eccentricity: 0.0113,
        rotationSpeed: 0.012,
        hasAtmosphere: true
    }
];

// ============================================
// CREATE PLANETS WITH ORBITAL PROPERTIES
// ============================================
const planets = [];

planetsData.forEach((data) => {
    // Create planet sphere
    const geometry = new THREE.IcosahedronGeometry(data.radius, 64);
    const material = new THREE.MeshStandardMaterial({
        color: data.color,
        metalness: 0.2,
        roughness: 0.8,
        emissive: data.isSun ? data.color : 0x000000,
        emissiveIntensity: data.isSun ? 1.5 : 0.1,
    });

    const planet = new THREE.Mesh(geometry, material);
    planet.castShadow = true;
    planet.receiveShadow = true;

    // Store orbital properties
    planet.userData = {
        name: data.name,
        radius: data.radius,
        orbitRadius: data.orbitRadius,
        semiMajor: data.orbitRadius,
        eccentricity: data.eccentricity || 0,
        semiMinor: data.orbitRadius * Math.sqrt(1 - (data.eccentricity || 0) * (data.eccentricity || 0)),
        orbitSpeed: data.orbitSpeed,
        rotationSpeed: data.rotationSpeed,
        currentAngle: Math.random() * Math.PI * 2, // Random starting position
        color: data.color,
        isSun: data.isSun
    };

    // Add atmosphere for gas giants
    if (data.hasAtmosphere) {
        const atmosphereGeometry = new THREE.IcosahedronGeometry(data.radius * 1.12, 32);
        const atmosphereMaterial = new THREE.MeshStandardMaterial({
            color: data.color,
            transparent: true,
            opacity: 0.15,
            emissive: data.color,
            emissiveIntensity: 0.2,
        });
        const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
        planet.add(atmosphere);
    }

    // Add Saturn's rings
    if (data.hasRings) {
        const baseRadius = data.radius * 1.4 + 10;
        const ringMaterialBase = new THREE.MeshStandardMaterial({
            color: 0xE6D5B8,
            metalness: 0.3,
            roughness: 0.6,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.85
        });

        // Create several thin concentric rings
        const ringCount = 5;
        const ringGap = 2.4;
        const ringWidth = 0.9;
        for (let i = 0; i < ringCount; i++) {
            const inner = baseRadius + i * ringGap;
            const outer = inner + ringWidth;
            const ringGeometry = new THREE.RingGeometry(inner, outer, 128);
            const ring = new THREE.Mesh(ringGeometry, ringMaterialBase.clone());
            ring.rotation.x = Math.PI / 5;
            ring.receiveShadow = true;
            ring.castShadow = false;
            planet.add(ring);
        }
    }

    // Add thin silver orbit lines (ellipses) - visually subtle
    if (data.orbitRadius > 0) {
        const a = data.orbitRadius;
        const e = data.eccentricity || 0;
        const b = a * Math.sqrt(1 - e * e);
        const orbitPoints = [];
        const segments = 256;
        for (let i = 0; i <= segments; i++) {
            const t = (i / segments) * Math.PI * 2;
            const x = a * Math.cos(t) - a * e; // focus at origin
            const z = b * Math.sin(t);
            orbitPoints.push(new THREE.Vector3(x, 0, z));
        }
        const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPoints);
        const orbitMaterial = new THREE.LineBasicMaterial({ color: 0xC0C0C0, opacity: 0.45, transparent: true });
        const orbitLine = new THREE.Line(orbitGeometry, orbitMaterial);
        orbitLine.renderOrder = 0;
        scene.add(orbitLine);
    }

    scene.add(planet);
    planets.push(planet);
});

// ============================================
// MOUSE CONTROLS
// ============================================
let selectedPlanet = null;
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

// Dark mode toggle variables
let isDarkMode = false;
let clickCount = 0;
let lastClickTime = 0;
let lastClickedPlanet = null;

// Store original light values
const originalLightValues = {
    ambientIntensity: 0.4,
    sunIntensity: 3
};

function toggleDarkMode() {
    isDarkMode = true;
    ambientLight.intensity = 0.1;
    sunLight.intensity = 0.5;
    
    // Darken all planets
    planets.forEach(planet => {
        planet.material.emissiveIntensity = 0;
    });
}

function restoreNormalMode() {
    isDarkMode = false;
    ambientLight.intensity = originalLightValues.ambientIntensity;
    sunLight.intensity = originalLightValues.sunIntensity;
    
    // Restore planet brightness
    planets.forEach(planet => {
        const data = planet.userData;
        planet.material.emissiveIntensity = data.isSun ? 1.5 : 0.1;
    });
}

document.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };

    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(planets);

    if (intersects.length > 0) {
        selectedPlanet = intersects[0].object;
        const data = selectedPlanet.userData;
        document.getElementById('planet-info').innerHTML = 
            `<strong style="color: #FFD700; font-size: 16px;">${data.name}</strong><br><span style="color: #4da6ff;">Orbital Radius: ${data.orbitRadius} | Orbital Speed: ${(data.orbitSpeed * 100).toFixed(2)}%</span>`;

        // Detect double-click and triple-click on the sun
        if (data.isSun) {
            const currentTime = Date.now();
            const timeDiff = currentTime - lastClickTime;

            if (timeDiff < 300 && lastClickedPlanet === selectedPlanet) {
                clickCount++;
            } else {
                clickCount = 1;
            }

            lastClickTime = currentTime;
            lastClickedPlanet = selectedPlanet;

            // Double-click: Dark mode
            if (clickCount === 2) {
                toggleDarkMode();
                console.log('Solar system is now DARK');
            }

            // Triple-click: Normal mode
            if (clickCount === 3) {
                restoreNormalMode();
                clickCount = 0;
                console.log('Solar system returned to NORMAL');
            }
        }
    } else {
        selectedPlanet = null;
        document.getElementById('planet-info').innerHTML = '<p style="font-size: 12px; color: #aaa;">Click on a planet to see details</p>';
    }
});

document.addEventListener('mousemove', (e) => {
    if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;
        const rotationSpeed = 0.005;

        camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), deltaX * rotationSpeed);
        camera.position.applyAxisAngle(
            camera.getWorldDirection(new THREE.Vector3()).cross(new THREE.Vector3(0, 1, 0)),
            deltaY * rotationSpeed
        );

        previousMousePosition = { x: e.clientX, y: e.clientY };
    }
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

document.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomSpeed = 3;
    const direction = camera.position.clone().normalize();
    if (e.deltaY > 0) {
        camera.position.addScaledVector(direction, zoomSpeed);
    } else {
        camera.position.addScaledVector(direction, -zoomSpeed);
    }
});

// ============================================
// SIMULATION CONTROLS
// ============================================
let simulationSpeed = 1;
let isPaused = false;

document.getElementById('speed-slider').addEventListener('input', (e) => {
    simulationSpeed = parseFloat(e.target.value);
    document.getElementById('speed-value').textContent = simulationSpeed.toFixed(1) + 'x';
    document.getElementById('speed-display').textContent = simulationSpeed.toFixed(1) + 'x';
});

document.getElementById('pause-checkbox').addEventListener('change', (e) => {
    isPaused = e.target.checked;
    document.getElementById('status').textContent = isPaused ? 'Paused' : 'Running';
    document.getElementById('speed-control').classList.toggle('paused', isPaused);
});

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        isPaused = !isPaused;
        document.getElementById('pause-checkbox').checked = isPaused;
        document.getElementById('status').textContent = isPaused ? 'Paused' : 'Running';
        document.getElementById('speed-control').classList.toggle('paused', isPaused);
    }
});

// ============================================
// ANIMATION LOOP - PLANETS ORBIT THE SUN
// ============================================
function animate() {
    requestAnimationFrame(animate);

    if (!isPaused) {
        planets.forEach((planet) => {
            const data = planet.userData;

            // ORBITAL MOTION - Update angle and position (elliptical orbits, Sun at focus)
            if (data.semiMajor > 0) {
                data.currentAngle += data.orbitSpeed * simulationSpeed * 0.01;

                const a = data.semiMajor;
                const e = data.eccentricity || 0;
                const b = data.semiMinor || (a * Math.sqrt(1 - e * e));

                // Parametric ellipse with focus at origin: x = a*cos(t) - a*e, z = b*sin(t)
                planet.position.x = a * Math.cos(data.currentAngle) - a * e;
                planet.position.z = b * Math.sin(data.currentAngle);
                planet.position.y = 0;
            }

            // PLANET ROTATION - Around its own axis
            if (data.rotationSpeed !== undefined) {
                planet.rotation.y += data.rotationSpeed * simulationSpeed;
            }
        });
    }

    // Camera focuses on center (Sun)
    if (!selectedPlanet) {
        camera.lookAt(0, 0, 0);
    } else {
        camera.lookAt(selectedPlanet.position);
    }

    renderer.render(scene, camera);
}

animate();

// ============================================
// WINDOW RESIZE
// ============================================
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
