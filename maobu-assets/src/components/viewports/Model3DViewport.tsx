import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Model3DViewport: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 260;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#14171d');

    // Grid helper (3D 地面网格)
    const gridHelper = new THREE.GridHelper(10, 20, 0x3b82f6, 0x272b36);
    scene.add(gridHelper);

    // Lighting
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.6);
    fillLight.position.set(-5, 3, -5);
    scene.add(fillLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(2.5, 2.0, 3.2);
    camera.lookAt(0, 0.5, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Demo Chair Mesh (模拟 Vintage_Chair.glb 材质与几何)
    const chairGroup = new THREE.Group();

    // Seat Cushion
    const seatGeo = new THREE.BoxGeometry(1.2, 0.25, 1.2);
    const seatMat = new THREE.MeshStandardMaterial({
      color: 0x5c3a21,
      roughness: 0.3,
      metalness: 0.1,
    });
    const seat = new THREE.Mesh(seatGeo, seatMat);
    seat.position.y = 0.5;
    chairGroup.add(seat);

    // Backrest
    const backGeo = new THREE.BoxGeometry(1.2, 0.9, 0.2);
    const back = new THREE.Mesh(backGeo, seatMat);
    back.position.set(0, 1.0, -0.5);
    chairGroup.add(back);

    // Wood Legs (4腿)
    const legGeo = new THREE.CylinderGeometry(0.05, 0.03, 0.6, 16);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x2e1a0c, roughness: 0.5 });

    const positions: [number, number][] = [
      [-0.5, -0.5],
      [0.5, -0.5],
      [-0.5, 0.5],
      [0.5, 0.5],
    ];
    positions.forEach(([x, z]) => {
      const leg = new THREE.Mesh(legGeo, legMat);
      leg.position.set(x, 0.25, z);
      chairGroup.add(leg);
    });

    scene.add(chairGroup);

    // Animation Loop
    let animId: number;
    const animate = () => {
      chairGroup.rotation.y += 0.003;
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {/* Three.js Canvas 挂载点 */}
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />

      {/* 左侧工具工具按钮链 */}
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          backgroundColor: 'rgba(20, 23, 29, 0.85)',
          backdropFilter: 'blur(8px)',
          padding: 4,
          borderRadius: 6,
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <button className="header-tool-btn" style={{ width: 24, height: 24, fontSize: 12 }} title="旋转视角">↻</button>
        <button className="header-tool-btn" style={{ width: 24, height: 24, fontSize: 12 }} title="平移">⊹</button>
        <button className="header-tool-btn" style={{ width: 24, height: 24, fontSize: 12 }} title="缩放">⇲</button>
        <button className="header-tool-btn" style={{ width: 24, height: 24, fontSize: 12 }} title="重置视角">🎯</button>
        <button className="header-tool-btn" style={{ width: 24, height: 24, fontSize: 12 }} title="切换灯光">💡</button>
      </div>

      {/* 右上角 XYZ 坐标轴 Gizmo */}
      <div
        style={{
          position: 'absolute',
          top: 12,
          right: 12,
          width: 36,
          height: 36,
          borderRadius: '50%',
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justify-content: 'center',
          fontSize: 10,
          color: '#3b82f6',
          fontWeight: 700,
        }}
      >
        XYZ
      </div>

      {/* 底部缩放状态倍率 */}
      <div
        style={{
          position: 'absolute',
          bottom: 8,
          right: 12,
          fontSize: 11,
          color: 'var(--text-sub)',
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '2px 6px',
          borderRadius: 4,
        }}
      >
        1.0x
      </div>
    </div>
  );
};
