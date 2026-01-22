
import React, { useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';

const ThreeBackground = forwardRef((props, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heartsRef = useRef<THREE.Mesh[]>([]);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useImperativeHandle(ref, () => ({
    animateExit: () => {
      heartsRef.current.forEach((heart, i) => {
        const tl = gsap.timeline();
        
        // Swirl outwards and upwards
        tl.to(heart.position, {
          y: 30,
          x: heart.position.x + (Math.random() > 0.5 ? 20 : -20),
          z: heart.position.z + (Math.random() - 0.5) * 30,
          duration: 5 + Math.random() * 2,
          ease: 'power2.in',
          delay: i * 0.04,
          onUpdate: () => {
            // Add a spiral/swirl effect during the transition
            const progress = tl.progress();
            const angle = progress * Math.PI * 4;
            const radius = progress * 5;
            heart.position.x += Math.cos(angle + i) * radius * 0.05;
            heart.position.z += Math.sin(angle + i) * radius * 0.05;
          }
        });

        tl.to(heart.rotation, {
          x: heart.rotation.x + Math.PI * 6,
          y: heart.rotation.y + Math.PI * 6,
          z: heart.rotation.z + Math.PI * 3,
          duration: 5,
          ease: 'none'
        }, 0);

        tl.to(heart.scale, {
          x: 0,
          y: 0,
          z: 0,
          duration: 2.5,
          ease: 'power2.in'
        }, '-=2.5');
      });
    }
  }));

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 12;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    rendererRef.current = renderer;
    containerRef.current.appendChild(renderer.domElement);

    // Heart Shape construction
    const x = 0, y = 0;
    const heartShape = new THREE.Shape();
    heartShape.moveTo( x + 5, y + 5 );
    heartShape.bezierCurveTo( x + 5, y + 5, x + 4, y, x, y );
    heartShape.bezierCurveTo( x - 6, y, x - 6, y + 7,x - 6, y + 7 );
    heartShape.bezierCurveTo( x - 6, y + 11, x - 3, y + 15.4, x + 5, y + 19 );
    heartShape.bezierCurveTo( x + 12, y + 15.4, x + 16, y + 11, x + 16, y + 7 );
    heartShape.bezierCurveTo( x + 16, y + 7, x + 16, y, x + 10, y );
    heartShape.bezierCurveTo( x + 7, y, x + 5, y + 5, x + 5, y + 5 );

    const extrudeSettings = { 
      depth: 1, 
      bevelEnabled: true, 
      bevelSegments: 5, 
      steps: 2, 
      bevelSize: 1, 
      bevelThickness: 1 
    };
    
    const geometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
    geometry.center();
    geometry.scale(0.07, 0.07, 0.07);
    geometry.rotateX(Math.PI); 

    const material = new THREE.MeshPhongMaterial({ 
      color: 0xff3366, 
      shininess: 150, 
      specular: 0xffffff,
      emissive: 0x440011,
      transparent: true,
      opacity: 0.9
    });

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xff6699, 1.5, 100);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x66ccff, 0.8, 100);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);

    const heartMeshes: THREE.Mesh[] = [];
    const count = 25;
    for (let i = 0; i < count; i++) {
      const heart = new THREE.Mesh(geometry, material.clone());
      heart.position.set(
        (Math.random() - 0.5) * 45,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20
      );
      heart.rotation.set(
        Math.random() * Math.PI, 
        Math.random() * Math.PI, 
        Math.random() * Math.PI
      );
      const scale = 0.5 + Math.random() * 1.2;
      heart.scale.set(scale, scale, scale);
      scene.add(heart);
      heartMeshes.push(heart);
    }
    heartsRef.current = heartMeshes;

    let frame = 0;
    const animate = () => {
      frame++;
      heartMeshes.forEach((heart, i) => {
        heart.rotation.y += 0.006 + (i % 5) * 0.001;
        heart.rotation.x += 0.004;
        heart.position.y += Math.sin(frame * 0.008 + i) * 0.01;
        heart.position.x += Math.cos(frame * 0.012 + i) * 0.006;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!cameraRef.current || !rendererRef.current) return;
      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none" />;
});

export default ThreeBackground;
