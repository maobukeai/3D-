import { create } from 'zustand';
import type { ActiveFilters, ViewLayoutMode } from '../types/workspace';

interface WorkspaceUIStoreState {
  activeFilters: ActiveFilters;
  selectedAssetId: string;
  selectedAssetType: 'model' | 'material' | 'image';
  layoutMode: ViewLayoutMode;
  cardZoomScale: number; // 0.5 ~ 1.5

  // Actions
  setSelectedAsset: (id: string, type: 'model' | 'material' | 'image') => void;
  setSearchQuery: (query: string) => void;
  setCategory: (category: 'all' | 'model' | 'material' | 'image', subCategory?: string) => void;
  setLibrary: (libraryId: string) => void;
  setCardZoomScale: (scale: number) => void;
  setLayoutMode: (mode: ViewLayoutMode) => void;
}

export const useWorkspaceStore = create<WorkspaceUIStoreState>((set) => ({
  activeFilters: {
    libraryId: 'all',
    category: 'all',
    subCategory: undefined,
    searchQuery: '',
    selectedTag: undefined,
  },
  selectedAssetId: 'model-1', // 默认选中 Vintage_Chair.glb
  selectedAssetType: 'model',
  layoutMode: 'three-column',
  cardZoomScale: 1.0,

  setSelectedAsset: (id, type) =>
    set({
      selectedAssetId: id,
      selectedAssetType: type,
    }),

  setSearchQuery: (query) =>
    set((state) => ({
      activeFilters: { ...state.activeFilters, searchQuery: query },
    })),

  setCategory: (category, subCategory) =>
    set((state) => ({
      activeFilters: { ...state.activeFilters, category, subCategory },
    })),

  setLibrary: (libraryId) =>
    set((state) => ({
      activeFilters: { ...state.activeFilters, libraryId },
    })),

  setCardZoomScale: (scale) => set({ cardZoomScale: scale }),

  setLayoutMode: (mode) => set({ layoutMode: mode }),
}));
