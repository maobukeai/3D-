/**
 * 猫步素材管理 - 核心类型定义
 * 架构设计原则：扁平化、索引友好、按需加载
 */

export type AssetType = 'model' | 'material' | 'image';
export type ModelFormat = 'glb' | 'gltf' | 'fbx' | 'obj';
export type ImageFormat = 'jpg' | 'png' | 'webp' | 'hdr' | 'exr';

// 基础元数据 (轻量级，用于列表快速渲染)
export interface AssetMeta {
  id: string;
  name: string;
  path: string; // 本地绝对路径
  type: AssetType;
  thumbnail?: string; // Base64 或 blob:url (小图)
  tags: string[];
  createdAt: number;
  updatedAt: number;
  size: number; // 字节
}

// 模型特有元数据 (重数据，仅在详情/预览时加载)
export interface ModelDetails extends AssetMeta {
  type: 'model';
  format: ModelFormat;
  stats?: {
    vertices: number;
    triangles: number;
    materials: number;
    animations: number;
  };
  boundingBox?: { min: [number, number, number], max: [number, number, number] };
}

// 材质特有元数据
export interface MaterialDetails extends AssetMeta {
  type: 'material';
  channels: {
    albedo?: string;
    normal?: string;
    roughness?: string;
    metalness?: string;
    ao?: string;
  };
  resolution?: { width: number; height: number };
}

// 图片特有元数据
export interface ImageDetails extends AssetMeta {
  type: 'image';
  format: ImageFormat;
  resolution?: { width: number; height: number };
  colorSpace?: string;
}

export type Asset = AssetMeta | ModelDetails | MaterialDetails | ImageDetails;

// 视图状态
export interface ViewState {
  currentWorkspace: AssetType | 'all';
  searchQuery: string;
  selectedIds: Set<string>;
  viewMode: 'grid' | 'list' | 'masonry'; // 瀑布流仅对图片有效
  sortBy: 'date' | 'name' | 'size';
  sortOrder: 'asc' | 'desc';
}

// 性能配置
export interface PerformanceConfig {
  virtualScrollOverhead: number; // 预渲染数量
  thumbnailCacheSize: number; // 内存缓存上限 (MB)
  maxConcurrentLoads: number; // 最大并发加载数
}

export const DEFAULT_PERF_CONFIG: PerformanceConfig = {
  virtualScrollOverhead: 10,
  thumbnailCacheSize: 200,
  maxConcurrentLoads: 4,
};