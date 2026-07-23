/**
 * 工作区与 UI 交互类型定义
 */
import type { AssetCategory } from './asset';

export type ViewLayoutMode = 'three-column' | 'single-column' | 'grid-only';

export interface CategoryItem {
  id: string;
  name: string;
  count: number;
  icon?: string;
  children?: CategoryItem[];
}

export interface LibraryItem {
  id: string;
  name: string;
  count: number;
  icon: string;
}

export interface TagItem {
  id: string;
  name: string;
  count: number;
}

export interface ActiveFilters {
  libraryId: string;    // 'all' | 'recent' | 'favorites' | 'trash'
  category: AssetCategory | 'all';
  subCategory?: string;
  searchQuery: string;
  selectedTag?: string;
}
