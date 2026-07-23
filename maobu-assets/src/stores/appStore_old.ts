import { create } from 'zustand';
import type { AppState, Asset, Library } from '../types';

export const useAppStore = create<AppState>((set) => ({
  assets: [],
  tags: [],
  libraries: [],
  selectedAssetId: null,
  searchQuery: '',
  filterTags: [],

  addAsset: (asset: Asset) => {
    set((state) => ({
      assets: [...state.assets, asset],
    }));
  },

  removeAsset: (id: string) => {
    set((state) => ({
      assets: state.assets.filter((a) => a.id !== id),
    }));
  },

  updateAsset: (assetData: Partial<Asset> & { id: string }) => {
    set((state) => ({
      assets: state.assets.map((a) =>
        a.id === assetData.id ? { ...a, ...assetData, updatedAt: Date.now() } : a
      ),
    }));
  },

  selectAsset: (id: string | null) => {
    set({ selectedAssetId: id });
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  addTag: (tagName: string) => {
    set((state) => {
      const existingTag = state.tags.find((t) => t.name === tagName);
      if (existingTag) {
        return {
          tags: state.tags.map((t) =>
            t.name === tagName ? { ...t, assetCount: t.assetCount + 1 } : t
          ),
        };
      }
      return {
        tags: [
          ...state.tags,
          {
            id: crypto.randomUUID(),
            name: tagName,
            color: `hsl(${Math.random() * 360}, 70%, 50%)`,
            assetCount: 1,
          },
        ],
      };
    });
  },

  removeTag: (tagName: string) => {
    set((state) => ({
      tags: state.tags.filter((t) => t.name !== tagName),
      assets: state.assets.map((a) => ({
        ...a,
        tags: a.tags.filter((t) => t !== tagName),
      })),
    }));
  },

  addLibrary: (library: Library) => {
    set((state) => ({
      libraries: [...state.libraries, library],
    }));
  },

  removeLibrary: (id: string) => {
    set((state) => ({
      libraries: state.libraries.filter((l) => l.id !== id),
    }));
  },
}));
