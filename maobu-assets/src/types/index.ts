// 猫步素材管理 - 类型定义

export interface Asset {
  id: string;
  name: string;
  filePath: string;
  fileType: AssetType;
  thumbnailPath?: string;
  tags: string[];
  metadata: AssetMetadata;
  createdAt: number;
  updatedAt: number;
}

export type AssetType = 
  | 'model_3d'      // GLB, GLTF, FBX, OBJ
  | 'texture'       // PNG, JPG, TIFF, EXR
  | 'material'      // MTX, MAT
  | 'hdr'          // HDR, EXR
  | 'unknown';

export interface AssetMetadata {
  // 3D模型元数据
  vertexCount?: number;
  faceCount?: number;
  materialCount?: number;
  textureCount?: number;
  fileSize: number;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
  // 贴图像素尺寸
  imageDimensions?: {
    width: number;
    height: number;
  };
}

export interface Tag {
  id: string;
  name: string;
  color: string;
  assetCount: number;
}

export interface Library {
  id: string;
  name: string;
  rootPath: string;
  assetCount: number;
  lastScanAt?: number;
}

export interface AppState {
  assets: Asset[];
  tags: Tag[];
  libraries: Library[];
  selectedAssetId: string | null;
  searchQuery: string;
  filterTags: string[];
  
  // Actions
  addAsset: (asset: Asset) => void;
  removeAsset: (id: string) => void;
  updateAsset: (asset: Partial<Asset> & { id: string }) => void;
  selectAsset: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  addTag: (tag: string) => void;
  removeTag: (tag: string) => void;
  addLibrary: (library: Library) => void;
  removeLibrary: (id: string) => void;
}
