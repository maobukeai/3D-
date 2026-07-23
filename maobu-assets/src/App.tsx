/**
 * 猫步素材管理 - 主应用入口
 * Apple 风格 UI + 三工作区架构 + 高性能虚拟滚动
 */
import React, { useMemo } from 'react';
import { WorkspaceSwitcher } from './components/WorkspaceSwitcher';
import { ModelWorkspace } from './components/ModelWorkspace';
import { MaterialWorkspace } from './components/MaterialWorkspace';
import { ImageWorkspace } from './components/ImageWorkspace';
import { useWorkspaceStore } from './stores/workspaceStore';
import type { ModelDetails, MaterialDetails, ImageDetails } from './types/core';
import './styles/apple.css';

// Mock 数据生成器 (演示用，实际项目从 Tauri/Rust 后端获取)
const generateMockData = () => {
  const models: ModelDetails[] = Array.from({ length: 100 }, (_, i) => ({
    id: `model-${i}`,
    name: `Model_${String(i).padStart(3, '0')}.glb`,
    path: `/assets/models/model_${i}.glb`,
    type: 'model' as const,
    format: 'glb',
    size: Math.random() * 50 * 1024 * 1024,
    tags: i % 2 === 0 ? ['character'] : ['prop'],
    createdAt: Date.now() - i * 86400000,
    updatedAt: Date.now() - i * 86400000,
    stats: {
      vertices: Math.floor(Math.random() * 100000),
      triangles: Math.floor(Math.random() * 50000),
      materials: Math.floor(Math.random() * 5) + 1,
      animations: Math.floor(Math.random() * 3),
    },
  }));

  const materials: MaterialDetails[] = Array.from({ length: 150 }, (_, i) => ({
    id: `material-${i}`,
    name: `Material_${String(i).padStart(3, '0')}`,
    path: `/assets/materials/mat_${i}`,
    type: 'material' as const,
    size: Math.random() * 20 * 1024 * 1024,
    tags: [['metal', 'wood', 'fabric'][i % 3]],
    createdAt: Date.now() - i * 86400000,
    updatedAt: Date.now() - i * 86400000,
    channels: {
      albedo: `/textures/mat_${i}_albedo.jpg`,
      normal: `/textures/mat_${i}_normal.jpg`,
      roughness: `/textures/mat_${i}_roughness.jpg`,
      metalness: `/textures/mat_${i}_metalness.jpg`,
    },
    resolution: { width: 2048, height: 2048 },
  }));

  const images: ImageDetails[] = Array.from({ length: 200 }, (_, i) => ({
    id: `image-${i}`,
    name: `Image_${String(i).padStart(3, '0')}.jpg`,
    path: `/assets/images/img_${i}.jpg`,
    type: 'image' as const,
    format: 'jpg' as const,
    size: Math.random() * 10 * 1024 * 1024,
    tags: i % 2 === 0 ? ['reference'] : ['hdri'],
    createdAt: Date.now() - i * 86400000,
    updatedAt: Date.now() - i * 86400000,
    thumbnail: `https://picsum.photos/400/300?random=${i}`,
    resolution: { width: 1920 + (i % 5) * 100, height: 1080 + (i % 3) * 100 },
  }));

  return { models, materials, images };
};

const App: React.FC = () => {
  const { currentWorkspace, searchQuery, setSearchQuery } = useWorkspaceStore();
  const { models, materials, images } = useMemo(() => generateMockData(), []);

  // 过滤逻辑 (实际项目中应使用 tantivy 索引优化)
  const filteredModels = useMemo(
    () => models.filter((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [models, searchQuery]
  );

  const filteredMaterials = useMemo(
    () => materials.filter((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [materials, searchQuery]
  );

  const filteredImages = useMemo(
    () => images.filter((img) => img.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [images, searchQuery]
  );

  const renderWorkspace = () => {
    switch (currentWorkspace) {
      case 'model':
        return <ModelWorkspace models={filteredModels} />;
      case 'material':
        return <MaterialWorkspace materials={filteredMaterials} />;
      case 'image':
        return <ImageWorkspace images={filteredImages} />;
      default:
        // 全部模式：并排显示三个工作区的预览
        return (
          <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
            <div style={{ flex: 1, borderRight: '1px solid var(--mb-border)', overflow: 'hidden' }}>
              <ModelWorkspace models={filteredModels.slice(0, 20)} />
            </div>
            <div style={{ flex: 1, borderRight: '1px solid var(--mb-border)', overflow: 'hidden' }}>
              <MaterialWorkspace materials={filteredMaterials.slice(0, 20)} />
            </div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <ImageWorkspace images={filteredImages.slice(0, 20)} />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="app-container">
      {/* 顶部工具栏 */}
      <div className="toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="搜索素材..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="icon-btn" title="导入文件夹">
          📥
        </button>
        <button className="icon-btn" title="视图模式">
          ⊞
        </button>
        <button className="icon-btn" title="设置">
          ⚙
        </button>
      </div>

      {/* 工作区切换器 - Apple 风格分段控制器 */}
      <WorkspaceSwitcher />

      {/* 主内容区 */}
      <div className="main-content">{renderWorkspace()}</div>
    </div>
  );
};

export default App;
