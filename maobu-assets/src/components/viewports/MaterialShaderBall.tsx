import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const MaterialShaderBall: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 180;
    const height = container.clientHeight || 260;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#14171d');

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 3.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const light1 = new THREE.DirectionalLight(0xffffff, 1.8);
    light1.position.set(5, 5, 5);
    scene.add(light1);

    const light2 = new THREE.DirectionalLight(0x60a5fa, 0.5);
    light2.position.set(-5, -5, -2);
    scene.add(light2);

    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);

    // PBR Sphere Mesh (ShaderBall 木纹球)
    const ballGeo = new THREE.SphereGeometry(1, 64, 64);

    // 木材质感 MeshStandardMaterial
    const pbrMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      roughness: 0.35,
      metalness: 0.1,
    });
    const ballMesh = new THREE.Mesh(ballGeo, pbrMat);
    scene.add(ballMesh);

    // Inner ring pedestal (底座)
    const baseGeo = new THREE.CylinderGeometry(1.1, 1.2, 0.2, 32);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.8 });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = -1.1;
    scene.add(baseMesh);

    let animId: number;
    const animate = () => {
      ballMesh.rotation.y += 0.005;
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      {/* 3D 材质球 Canvas */}
      <div ref={mountRef} style={{ width: '50%', height: '100%' }} />

      {/* 右侧 PBR 通道元数据面板 */}
      <div
        style={{
          width: '50%',
          padding: '12px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 6,
          fontSize: 11,
          borderLeft: '1px solid var(--border-color)',
          backgroundColor: '#121419',
        }}
      >
        <div style={{ fontSize: 10, color: 'var(--text-sub)' }}>材质类型</div>
        <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>PBR 材质</div>

        <div style={{ fontSize: 10, color: 'var(--text-sub)', marginTop: 4 }}>分辨率</div>
        <div style={{ fontWeight: 600 }}>4096 x 4096</div>

        <div style={{ fontSize: 10, color: 'var(--text-sub)', marginTop: 4 }}>大小</div>
        <div style={{ fontWeight: 600 }}>85.6 MB</div>

        <div style={{ fontSize: 10, color: 'var(--text-sub)', marginTop: 4 }}>包含贴图</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {['Albedo', 'Normal', 'Roughness', 'Metallic', 'AO', 'Height'].map((map) => (
            <span
              key={map}
              style={{
                fontSize: 9,
                backgroundColor: 'var(--bg-dark-card)',
                border: '1px solid var(--border-color)',
                padding: '1px 4px',
                borderRadius: 3,
                color: 'var(--text-muted)',
              }}
            >
              {map}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
