/**
 * 属性检查器 Inspector 数据结构定义
 */

export interface LinkedAssetRef {
  id: string;
  name: string;
  type: 'material' | 'texture' | 'image';
}

export interface AssetDetailInspector {
  assetId: string;
  name: string;
  categoryName: string;
  format: string;
  sizeFormatted: string;
  polygons: number;
  vertices: number;
  materialsCount: number;
  bonesCount: string;
  updatedAt: string;
  createdAt: string;
  tags: string[];
  angleThumbnails: string[];
  linkedAssets: LinkedAssetRef[];
  customProperties: {
    author: string;
    copyright: string;
    source: string;
  };
}
