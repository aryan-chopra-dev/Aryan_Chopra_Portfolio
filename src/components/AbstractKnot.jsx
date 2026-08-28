import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const AbstractKnot = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    // =========================================================
    // SCENE
    // =========================================================

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.set(0, 0, 8);

    // =========================================================
    // RENDERER
    // =========================================================

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    // =========================================================
    // MAIN ARCHITECTURAL GROUP
    // =========================================================

    const structure = new THREE.Group();

    structure.rotation.x = -0.08;
    structure.rotation.y = -0.25;

    scene.add(structure);

    // =========================================================
    // MATERIALS
    // =========================================================

    const frameMaterial = new THREE.MeshBasicMaterial({
      color: 0xd8d8d2,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
    });

    const darkMaterial = new THREE.MeshBasicMaterial({
      color: 0x15191d,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
    });

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0xcfd2ca,
      transparent: true,
      opacity: 0.52,
    });

    const accentMaterial = new THREE.LineBasicMaterial({
      color: 0xc7ff3d,
      transparent: true,
      opacity: 0.8,
    });

    // =========================================================
    // HELPER — CREATE ARCHITECTURAL FRAME
    // =========================================================

    const createFrame = ({
      width,
      height,
      depth,
      position,
      rotation,
      opacity = 0.5,
    }) => {
      const group = new THREE.Group();

      const box = new THREE.BoxGeometry(
        width,
        height,
        depth
      );

      const edges = new THREE.EdgesGeometry(box);

      const lines = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({
          color: 0xd8d8d2,
          transparent: true,
          opacity,
        })
      );

      group.add(lines);

      group.position.set(
        position[0],
        position[1],
        position[2]
      );

      group.rotation.set(
        rotation[0],
        rotation[1],
        rotation[2]
      );

      box.dispose();

      return group;
    };

    // =========================================================
    // LARGE BACK FRAME
    // =========================================================

    const backFrame = createFrame({
      width: 3.4,
      height: 4.2,
      depth: 0.08,
      position: [0.15, 0.05, -0.55],
      rotation: [0.04, -0.22, -0.06],
      opacity: 0.35,
    });

    structure.add(backFrame);

    // =========================================================
    // FRONT FRAME
    // =========================================================

    const frontFrame = createFrame({
      width: 2.55,
      height: 3.15,
      depth: 0.08,
      position: [0.35, -0.1, 0.45],
      rotation: [-0.05, 0.28, 0.08],
      opacity: 0.58,
    });

    structure.add(frontFrame);

    // =========================================================
    // SIDE FRAME
    // =========================================================

    const sideFrame = createFrame({
      width: 1.75,
      height: 3.75,
      depth: 0.06,
      position: [-1.35, 0.15, 0.05],
      rotation: [0.12, -0.52, -0.08],
      opacity: 0.25,
    });

    structure.add(sideFrame);

    // =========================================================
    // CENTRAL SOLID PANEL
    // =========================================================

    const panelGeometry = new THREE.BoxGeometry(
      1.35,
      2.05,
      0.055
    );

    const centralPanel = new THREE.Mesh(
      panelGeometry,
      darkMaterial
    );

    centralPanel.position.set(
      0.18,
      -0.05,
      0.15
    );

    centralPanel.rotation.set(
      -0.08,
      0.22,
      0.05
    );

    structure.add(centralPanel);

    // =========================================================
    // INNER FRAME
    // =========================================================

    const innerGeometry = new THREE.BoxGeometry(
      1.05,
      1.65,
      0.06
    );

    const innerEdges = new THREE.EdgesGeometry(
      innerGeometry
    );

    const innerFrame = new THREE.LineSegments(
      innerEdges,
      edgeMaterial
    );

    innerFrame.position.set(
      0.18,
      -0.05,
      0.22
    );

    innerFrame.rotation.set(
      -0.08,
      0.22,
      0.05
    );

    structure.add(innerFrame);

    // =========================================================
    // FLOATING TOP PLANE
    // =========================================================

    const topGeometry = new THREE.BoxGeometry(
      2.2,
      0.055,
      0.8
    );

    const topPanel = new THREE.Mesh(
      topGeometry,
      frameMaterial
    );

    topPanel.position.set(
      0.25,
      1.85,
      0.05
    );

    topPanel.rotation.set(
      0.02,
      -0.18,
      -0.04
    );

    structure.add(topPanel);

    // =========================================================
    // FLOATING SIDE PLANE
    // =========================================================

    const sideGeometry = new THREE.BoxGeometry(
      0.055,
      2.25,
      1.15
    );

    const sidePanel = new THREE.Mesh(
      sideGeometry,
      frameMaterial
    );

    sidePanel.position.set(
      1.55,
      0.1,
      0.05
    );

    sidePanel.rotation.set(
      0.04,
      -0.12,
      0.02
    );

    structure.add(sidePanel);

    // =========================================================
    // ACID GREEN ACCENT EDGE
    // =========================================================

    const accentGeometry = new THREE.BufferGeometry();

    accentGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [
          -0.9, 1.52, 0.53,
          0.85, 1.52, 0.53,
          0.85, -1.52, 0.53,
        ],
        3
      )
    );

    const accentLine = new THREE.Line(
      accentGeometry,
      accentMaterial
    );

    accentLine.rotation.set(
      -0.05,
      0.28,
      0.08
    );

    accentLine.position.set(
      0.35,
      -0.1,
      0
    );

    structure.add(accentLine);

    // =========================================================
    // SMALL FLOATING FRAME
    // =========================================================

    const smallFrame = createFrame({
      width: 1.1,
      height: 1.1,
      depth: 0.05,
      position: [1.55, -1.35, 0.35],
      rotation: [0.15, -0.35, 0.18],
      opacity: 0.28,
    });

    structure.add(smallFrame);

    // =========================================================
    // THIN CONNECTING LINES
    // =========================================================

    const connectorMaterial =
      new THREE.LineBasicMaterial({
        color: 0x7c858d,
        transparent: true,
        opacity: 0.25,
      });

    const connectorGeometry =
      new THREE.BufferGeometry();

    connectorGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [
          -1.45, 0.65, 0.05,
          0.15, 0.8, 0.35,

          0.85, -0.65, 0.35,
          1.55, -1.35, 0.35,

          0.85, 1.55, 0.2,
          1.55, 1.25, 0.05,
        ],
        3
      )
    );

    const connectors = new THREE.LineSegments(
      connectorGeometry,
      connectorMaterial
    );

    structure.add(connectors);

    // =========================================================
    // SUBTLE FLOOR PLANE
    // =========================================================

    const floorGeometry =
      new THREE.PlaneGeometry(
        5.5,
        5.5
      );

    const floorMaterial =
      new THREE.MeshBasicMaterial({
        color: 0x0d1115,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
      });

    const floor = new THREE.Mesh(
      floorGeometry,
      floorMaterial
    );

    floor.rotation.x =
      -Math.PI / 2;

    floor.position.y = -2.15;
    floor.position.z = -0.2;

    structure.add(floor);

    // =========================================================
    // MOUSE INTERACTION
    // =========================================================

    let targetX = 0;
    let targetY = 0;

    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (event) => {
      const rect =
        container.getBoundingClientRect();

      const normalizedX =
        (event.clientX - rect.left) /
          rect.width -
        0.5;

      const normalizedY =
        (event.clientY - rect.top) /
          rect.height -
        0.5;

      targetX = normalizedX;
      targetY = normalizedY;
    };

    container.addEventListener(
      'mousemove',
      handleMouseMove
    );

    // =========================================================
    // RESIZE
    // =========================================================

    const handleResize = () => {
      const width =
        container.clientWidth;

      const height =
        container.clientHeight;

      if (!width || !height) return;

      camera.aspect =
        width / height;

      camera.updateProjectionMatrix();

      renderer.setSize(
        width,
        height
      );
    };

    window.addEventListener(
      'resize',
      handleResize
    );

    // =========================================================
    // ANIMATION
    // =========================================================

    const clock = new THREE.Clock();

    let animationFrame;

    const animate = () => {
      animationFrame =
        requestAnimationFrame(
          animate
        );

      const time =
        clock.getElapsedTime();

      currentX +=
        (targetX - currentX) *
        0.025;

      currentY +=
        (targetY - currentY) *
        0.025;

      // Extremely slow rotation.
      structure.rotation.y =
        -0.25 +
        Math.sin(time * 0.18) *
          0.045 +
        currentX * 0.14;

      structure.rotation.x =
        -0.08 +
        currentY * 0.08;

      // Subtle floating motion.
      structure.position.y =
        Math.sin(time * 0.45) *
        0.035;

      renderer.render(
        scene,
        camera
      );
    };

    animate();

    // =========================================================
    // CLEANUP
    // =========================================================

    return () => {
      cancelAnimationFrame(
        animationFrame
      );

      container.removeEventListener(
        'mousemove',
        handleMouseMove
      );

      window.removeEventListener(
        'resize',
        handleResize
      );

      scene.traverse((object) => {
        if (object.geometry) {
          object.geometry.dispose();
        }

        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(
              (material) =>
                material.dispose()
            );
          } else {
            object.material.dispose();
          }
        }
      });

      renderer.dispose();

      if (
        renderer.domElement &&
        container.contains(
          renderer.domElement
        )
      ) {
        container.removeChild(
          renderer.domElement
        );
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="abstract-knot"
      aria-hidden="true"
    />
  );
};

export default AbstractKnot;