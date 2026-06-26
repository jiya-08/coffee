import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

/**
 * CoffeePack3D - Interactive 3D Coffee Package component using vanilla Three.js.
 * Renders a puffed coffee bag with custom dynamic textures, lighting, floating beans, and steam particles.
 * @param {string} productId - 'p1' (Agglo 70:30) or 'p2' (Cafe Special)
 * @param {number} scrollProgress - linked scroll progress for rotation animations (0 to 1)
 * @param {boolean} autoRotate - auto rotation flag
 */
export default function CoffeePack3D({ productId = 'p1', scrollProgress = 0, autoRotate = true, interactive = true }) {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const bagGroupRef = useRef(null);
  const particleGroupRef = useRef(null);
  const requestRef = useRef(null);
  
  // Mouse interaction state
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isDown: false, startX: 0, startY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth || 400;
    const height = containerRef.current.clientHeight || 500;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    // Transparent background
    scene.background = null;

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);
    cameraRef.current = camera;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xfff9f5, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight1.position.set(5, 5, 5);
    dirLight1.castShadow = true;
    dirLight1.shadow.mapSize.width = 1024;
    dirLight1.shadow.mapSize.height = 1024;
    dirLight1.shadow.bias = -0.001;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xc9a227, 0.4); // Gold tint backlight
    dirLight2.position.set(-5, 3, -5);
    scene.add(dirLight2);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
    fillLight.position.set(0, -3, 3);
    scene.add(fillLight);

    // 5. Generate Texture Canvas Dynamically
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 1024;
    textureCanvas.height = 1024;
    const ctx = textureCanvas.getContext('2d');

    const generateLabelTexture = () => {
      // Background colors
      const isAgglo = productId === 'p1';
      
      // Warm white/cream bag base
      ctx.fillStyle = '#FFF9F5';
      ctx.fillRect(0, 0, 1024, 1024);

      // Pouch side textures (slight brown shading on edges)
      const grad = ctx.createLinearGradient(0, 0, 1024, 0);
      grad.addColorStop(0, 'rgba(59, 36, 24, 0.08)');
      grad.addColorStop(0.1, 'rgba(59, 36, 24, 0.01)');
      grad.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
      grad.addColorStop(0.9, 'rgba(59, 36, 24, 0.01)');
      grad.addColorStop(1, 'rgba(59, 36, 24, 0.08)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 1024);

      // Top crimp lines
      ctx.strokeStyle = 'rgba(59, 36, 24, 0.15)';
      ctx.lineWidth = 2;
      for (let y = 0; y < 80; y += 8) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1024, y);
        ctx.stroke();
      }

      // Bottom crimp lines
      for (let y = 944; y < 1024; y += 8) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1024, y);
        ctx.stroke();
      }

      // Brand Logo KOFYCA (recreating user's red wordmark)
      ctx.fillStyle = '#D91F1F'; // Solid primary red
      ctx.font = '900 110px "Arial Black", Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.letterSpacing = '-2px';
      ctx.fillText('KOFYCA', 512, 280);

      // Tagline
      ctx.fillStyle = '#C9A227'; // Gold
      ctx.font = 'italic 500 28px "Georgia", serif';
      ctx.fillText('“Every Cup Begins With Passion.”', 512, 360);

      // Main product banner background
      ctx.fillStyle = isAgglo ? '#D91F1F' : '#3B2418';
      ctx.fillRect(150, 430, 724, 140);

      // Brand Logo border details in banner
      ctx.strokeStyle = '#C9A227';
      ctx.lineWidth = 4;
      ctx.strokeRect(160, 440, 704, 120);

      // Product Name inside banner
      ctx.fillStyle = '#FFF9F5';
      ctx.font = 'bold 64px "Playfair Display", serif';
      ctx.fillText(isAgglo ? 'AGGLO 70:30' : 'CAFE SPECIAL', 512, 500);

      // Description & Roast
      ctx.fillStyle = '#3B2418';
      ctx.font = '500 28px "Poppins", sans-serif';
      ctx.fillText(isAgglo ? 'STRONG  •  BOLD  •  RICH AROMA' : 'SMOOTH  •  BALANCED  •  PREMIUM', 512, 630);

      // Roast Info
      ctx.font = 'bold 24px "Poppins", sans-serif';
      ctx.fillText(`ROAST: ${isAgglo ? 'MEDIUM DARK' : 'PREMIUM'}`, 512, 680);

      // Flavor Notes badges
      const notes = isAgglo ? ['Chocolate', 'Caramel', 'Nutty'] : ['Honey', 'Hazelnut', 'Dark Cocoa'];
      ctx.font = '500 22px "Poppins", sans-serif';
      
      let startX = 250;
      notes.forEach((note) => {
        // Draw badge box
        ctx.fillStyle = '#F8F3EE';
        ctx.strokeStyle = 'rgba(59, 36, 24, 0.2)';
        ctx.lineWidth = 1.5;
        
        const textWidth = ctx.measureText(note).width;
        const boxWidth = textWidth + 40;
        
        ctx.beginPath();
        ctx.roundRect(startX, 730, boxWidth, 48, 24);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#3B2418';
        ctx.fillText(note, startX + boxWidth / 2, 754);
        startX += boxWidth + 30;
      });

      // Stars
      ctx.fillStyle = '#C9A227';
      ctx.font = '32px "serif"';
      ctx.fillText(isAgglo ? '★★★★★' : '★★★★☆', 512, 850);

      // Weight tag at the bottom
      ctx.fillStyle = 'rgba(59, 36, 24, 0.6)';
      ctx.font = '500 22px "Poppins", sans-serif';
      ctx.fillText('Net Wt. 250g | 8.8oz', 512, 910);
    };

    generateLabelTexture();
    const dynamicTexture = new THREE.CanvasTexture(textureCanvas);
    dynamicTexture.needsUpdate = true;

    // 6. Build the Puffed Coffee Pouch Geometry
    const bagGroup = new THREE.Group();
    bagGroupRef.current = bagGroup;
    scene.add(bagGroup);

    // Geometry parameters
    const w = 2.0;
    const h = 3.2;
    const d = 0.8;
    
    // Pouch body geometry with subdivisions so we can deform it
    const bodyGeometry = new THREE.BoxGeometry(w, h, d, 20, 20, 10);
    const position = bodyGeometry.attributes.position;
    
    // Deform box into a puffed pillow-pouch shape
    for (let i = 0; i < position.count; i++) {
      let x = position.getX(i);
      let y = position.getY(i);
      let z = position.getZ(i);

      // Normalise y coordinate from -1 to 1
      const ny = y / (h / 2); // -1 to 1
      
      // Puffed shape factor: maximum in the middle (ny=0) and tapering to 0 at the top (ny=1) and bottom (ny=-1)
      const puff = Math.cos(ny * Math.PI * 0.45); // Cosine curve
      
      // Push z outwards from the center to make it look inflated
      if (Math.abs(z) > 0.02) {
        z += Math.sign(z) * puff * 0.35;
      }
      
      // Pull side edges inwards slightly near top/bottom
      if (Math.abs(x) > 0.02) {
        x = x * (0.85 + 0.15 * puff);
      }

      position.setXYZ(i, x, y, z);
    }
    bodyGeometry.computeVertexNormals();

    // Material with dynamic texture & shiny foil look
    const bagMaterial = new THREE.MeshStandardMaterial({
      map: dynamicTexture,
      roughness: 0.18,
      metalness: 0.22,
      bumpScale: 0.05,
    });

    // Main pouch mesh
    const pouchMesh = new THREE.Mesh(bodyGeometry, bagMaterial);
    pouchMesh.castShadow = true;
    pouchMesh.receiveShadow = true;
    bagGroup.add(pouchMesh);

    // Add crimped sealed flap at the top
    const topCrimpH = 0.15;
    const topCrimpGeo = new THREE.BoxGeometry(w * 0.82, topCrimpH, d * 0.15);
    const topCrimpMat = new THREE.MeshStandardMaterial({
      color: 0xe8e1d9,
      roughness: 0.3,
      metalness: 0.5
    });
    const topCrimp = new THREE.Mesh(topCrimpGeo, topCrimpMat);
    topCrimp.position.set(0, (h / 2) + (topCrimpH / 2) - 0.02, 0);
    bagGroup.add(topCrimp);

    // Add crimped sealed flap at the bottom
    const bottomCrimpGeo = new THREE.BoxGeometry(w * 0.84, topCrimpH * 0.8, d * 0.12);
    const bottomCrimp = new THREE.Mesh(bottomCrimpGeo, topCrimpMat);
    bottomCrimp.position.set(0, -(h / 2) - (topCrimpH * 0.4) + 0.02, 0);
    bagGroup.add(bottomCrimp);

    // Floor shadow plane
    const shadowGeo = new THREE.PlaneGeometry(6, 6);
    // Draw canvas shadow texture
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    const shadowGrad = sCtx.createRadialGradient(64, 64, 0, 64, 64, 60);
    shadowGrad.addColorStop(0, 'rgba(36, 19, 12, 0.4)');
    shadowGrad.addColorStop(0.3, 'rgba(36, 19, 12, 0.2)');
    shadowGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    sCtx.fillStyle = shadowGrad;
    sCtx.fillRect(0, 0, 128, 128);

    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      blending: THREE.MultiplyBlending
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -2.1;
    scene.add(shadowMesh);

    // 7. Particle system for floating coffee beans & steam
    const particleGroup = new THREE.Group();
    particleGroupRef.current = particleGroup;
    scene.add(particleGroup);

    // Floating Coffee Beans (3D Ellipsoids)
    const beanCount = 15;
    const beanGeo = new THREE.SphereGeometry(0.12, 8, 8);
    beanGeo.scale(1.6, 1.0, 0.8); // Make it shaped like a bean
    const beanMat = new THREE.MeshStandardMaterial({
      color: 0x3b2418, // Dark coffee brown
      roughness: 0.6,
      metalness: 0.1
    });

    const beans = [];
    for (let i = 0; i < beanCount; i++) {
      const bean = new THREE.Mesh(beanGeo, beanMat);
      
      // Random coordinates around bag
      const radius = 2.0 + Math.random() * 2.0;
      const angle = Math.random() * Math.PI * 2;
      bean.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 4.0,
        (Math.random() - 0.5) * 3.0
      );
      
      bean.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        0
      );

      // Random speed and amplitude for floating
      bean.userData = {
        speedY: 0.2 + Math.random() * 0.4,
        rotSpeed: (Math.random() - 0.5) * 0.5,
        floatOffset: Math.random() * Math.PI * 2,
        initialPos: bean.position.clone()
      };
      
      particleGroup.add(bean);
      beans.push(bean);
    }

    // 8. Animation loop
    let clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Slow idle bobbing
      if (bagGroupRef.current) {
        bagGroupRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.08;
        
        // Handle auto-rotation
        if (autoRotate && !mouse.current.isDown) {
          // Slow continuous rotation
          bagGroupRef.current.rotation.y += delta * 0.25;
        }

        // Apply scroll-linked rotation progress (if set)
        if (scrollProgress > 0) {
          // Map scroll 0 -> 1 to complete 360-degree rotation
          bagGroupRef.current.rotation.y = scrollProgress * Math.PI * 2.5;
        }

        // Smooth mouse dragging follow
        if (interactive) {
          // Inertia logic for rotation
          mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.1;
          mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.1;

          if (mouse.current.isDown) {
            bagGroupRef.current.rotation.y += mouse.current.x * 0.05;
            bagGroupRef.current.rotation.x += mouse.current.y * 0.05;
            // Cap pitch rotation
            bagGroupRef.current.rotation.x = Math.max(-0.4, Math.min(0.4, bagGroupRef.current.rotation.x));
          }
        }
      }

      // Animate floating beans
      beans.forEach((bean) => {
        // Floating up and down
        bean.position.y = bean.userData.initialPos.y + Math.sin(elapsedTime * bean.userData.speedY + bean.userData.floatOffset) * 0.25;
        
        // Spin slowly
        bean.rotation.y += bean.userData.rotSpeed * delta;
        bean.rotation.x += bean.userData.rotSpeed * 0.5 * delta;

        // Circular orbit
        const ud = bean.userData;
        const orbitAngle = elapsedTime * 0.08 + ud.floatOffset;
        const distance = Math.sqrt(ud.initialPos.x * ud.initialPos.x + ud.initialPos.z * ud.initialPos.z);
        bean.position.x = Math.cos(orbitAngle) * distance;
        bean.position.z = Math.sin(orbitAngle) * distance;
      });

      renderer.render(scene, camera);
      requestRef.current = requestAnimationFrame(animate);
    };

    animate();

    // 9. Handlers for Mouse Interactions
    const onMouseDown = (e) => {
      if (!interactive) return;
      mouse.current.isDown = true;
      mouse.current.startX = e.clientX;
      mouse.current.startY = e.clientY;
    };

    const onMouseMove = (e) => {
      if (!interactive || !mouse.current.isDown) return;
      const deltaX = e.clientX - mouse.current.startX;
      const deltaY = e.clientY - mouse.current.startY;
      
      mouse.current.targetX = deltaX * 0.05;
      mouse.current.targetY = deltaY * 0.05;

      mouse.current.startX = e.clientX;
      mouse.current.startY = e.clientY;
    };

    const onMouseUp = () => {
      mouse.current.isDown = false;
      mouse.current.targetX = 0;
      mouse.current.targetY = 0;
    };

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();

      rendererRef.current.setSize(w, h);
    };

    // Attach listeners
    const container = containerRef.current;
    if (interactive) {
      container.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      
      // Touch support
      container.addEventListener('touchstart', (e) => {
        if (e.touches.length > 0) onMouseDown(e.touches[0]);
      });
      window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) onMouseMove(e.touches[0]);
      });
      window.addEventListener('touchend', onMouseUp);
    }
    
    window.addEventListener('resize', handleResize);

    // Clean up
    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        container.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
      }
      
      // Dispose geometry/materials
      bodyGeometry.dispose();
      bagMaterial.dispose();
      topCrimpGeo.dispose();
      topCrimpMat.dispose();
      bottomCrimpGeo.dispose();
      shadowGeo.dispose();
      shadowTex.dispose();
      shadowMat.dispose();
      beanGeo.dispose();
      beanMat.dispose();
      
      if (rendererRef.current && rendererRef.current.domElement) {
        container.removeChild(rendererRef.current.domElement);
      }
    };
  }, [productId, scrollProgress, autoRotate, interactive]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full cursor-grab active:cursor-grabbing relative flex items-center justify-center overflow-visible"
      style={{ minHeight: '380px' }}
    >
      {/* 3D Viewer Prompt Overlay */}
      {interactive && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-coffee/85 text-beige text-[10px] tracking-widest uppercase px-3 py-1 rounded-full pointer-events-none select-none backdrop-blur-sm border border-gold/15">
          Drag to Rotate 360°
        </div>
      )}
    </div>
  );
}
