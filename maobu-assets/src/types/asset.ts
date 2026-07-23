/**
 * 核心素材类型定义
 */

export type AssetCategory = 'model' | 'material' | 'image';

export interface BaseAsset {
  id: string;
  name: string;
  path: string;
  category: AssetCategory;
  subCategory: string; // 建筑, 家具, PBR材质, HDRI 等
  fileFormat: string;  // glb, gltf, hdr, jpg, png
  sizeBytes: number;
  sizeFormatted: string; // "12.4 MB"
  isStarred?: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ModelAsset extends BaseAsset {
  category: 'model';
  polygons: number;
  vertices: number;
  materialsCount: number;
  bonesCount?: number;
  thumbnailUrl: string;
}

export interface MaterialAsset extends BaseAsset {
  category: 'material';
  materialType: string; // "PBR 材质"
  resolution: string;   // "4096 x 4096"
  colorSpace: string;   // "sRGB"
  maps: string[];       // ['Albedo', 'Normal', 'Roughness', 'Metallic', 'AO', 'Height']
  previewColor?: string;
}

export interface ImageAsset extends BaseAsset {
  category: 'image';
  resolution: string;   // "8K", "4K"
  isHDR?: boolean;
  previewUrl: string;
}

export type AnyAsset = ModelAsset | MaterialAsset | ImageAsset;
