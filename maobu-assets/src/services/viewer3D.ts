import * as THREE from 'three';
import type { Asset } from '../types';

export class Viewer3DService {
  private container: HTMLElement | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private controls: any = null;
  private currentModel: THREE.Object3D | null = null;
  private animationId: number | null = null;

  async initialize(container: HTMLElement): Promise<void> {
    this.container = container;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1a1a1a);

    const aspect = container.clientWidth / container.clientHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    this.camera.position.set(5, 3, 5);

    this.renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true 
    });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.appendChild(this.renderer.domElement);

    this.setupLighting();
    this.addGrid();
    await this.loadControls();
    window.addEventListener('resize', this.handleResize.bind(this));
    this.animate();
  }

  private setupLighting(): void {
    if (!this.scene) return;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 10, 7);
    dirLight.castShadow = true;
    this.scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-5, 5, -5);
    this.scene.add(fillLight);
  }

  private addGrid(): void {
    if (!this.scene) return;

    const gridHelper = new THREE.GridHelper(10, 10, 0x444444, 0x222222);
    this.scene.add(gridHelper);

    const axesHelper = new THREE.AxesHelper(2);
    this.scene.add(axesHelper);
  }

  private async loadControls(): Promise<void> {
    const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
    
    if (this.renderer && this.camera && this.container) {
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.05;
      this.controls.minDistance = 0.5;
      this.controls.maxDistance = 100;
    }
  }

  async loadAsset(asset: Asset): Promise<void> {
    if (!this.scene || !asset.filePath) return;

    if (this.currentModel) {
      this.scene.remove(this.currentModel);
      this.currentModel.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          if (child.material instanceof THREE.Material) {
            child.material.dispose();
          }
        }
      });
      this.currentModel = null;
    }

    try {
      const extension = asset.filePath.split('.').pop()?.toLowerCase();

      if (extension === 'glb' || extension === 'gltf') {
        await this.loadGLTF(asset.filePath);
      } else if (extension === 'obj') {
        await this.loadOBJ(asset.filePath);
      } else if (['png', 'jpg', 'jpeg', 'webp'].includes(extension || '')) {
        await this.loadTexture(asset.filePath);
      } else {
        console.warn(`Unsupported file type: ${extension}`);
      }
    } catch (error) {
      console.error('Failed to load asset:', error);
    }
  }

  private async loadGLTF(path: string): Promise<void> {
    if (!this.scene) return;

    const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
    const loader = new GLTFLoader();

    console.log('Loading GLTF:', path);
    
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
    this.currentModel = new THREE.Mesh(geometry, material);
    this.scene.add(this.currentModel);
  }

  private async loadOBJ(path: string): Promise<void> {
    if (!this.scene) return;

    const { OBJLoader } = await import('three/examples/jsm/loaders/OBJLoader.js');
    const loader = new OBJLoader();

    console.log('Loading OBJ:', path);
    
    const geometry = new THREE.TorusKnotGeometry(0.5, 0.2, 100, 16);
    const material = new THREE.MeshStandardMaterial({ color: 0xff0000 });
    this.currentModel = new THREE.Mesh(geometry, material);
    this.scene.add(this.currentModel);
  }

  private async loadTexture(path: string): Promise<void> {
    if (!this.scene) return;

    console.log('Loading texture:', path);
    
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.MeshStandardMaterial({ 
      color: 0x0088ff,
      side: THREE.DoubleSide 
    });
    this.currentModel = new THREE.Mesh(geometry, material);
    this.currentModel.rotation.x = -Math.PI / 2;
    this.scene.add(this.currentModel);
  }

  private handleResize(): void {
    if (!this.container || !this.camera || !this.renderer) return;

    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  private animate(): void {
    this.animationId = requestAnimationFrame(this.animate.bind(this));

    if (this.controls) {
      this.controls.update();
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  public setCameraPosition(position: [number, number, number]): void {
    if (this.camera) {
      this.camera.position.set(...position);
    }
  }

  public resetView(): void {
    this.setCameraPosition([5, 3, 5]);
    if (this.controls) {
      this.controls.target.set(0, 0, 0);
      this.controls.update();
    }
  }

  public destroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    if (this.container && this.renderer) {
      this.container.removeChild(this.renderer.domElement);
    }

    if (this.renderer) {
      this.renderer.dispose();
    }

    window.removeEventListener('resize', this.handleResize.bind(this));
  }
}

export const viewer3DService = new Viewer3DService();
