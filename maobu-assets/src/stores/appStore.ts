import { create } from 'zustand';
import type { AppState, Asset, Library, Tag } from '../types';

interface AppStore extends AppState {
  // No additional properties needed
}

export const useAppStore = create<AppStore>()((set, get) => ({
  assets: [],
  tags: [],
  libraries: [],
  selectedAssetId: null,
  searchQuery: '',
  filterTags: [],
  
  addAsset: (asset: Asset) => {
    set((state: AppState) => ({
      assets: [...state.assets, asset],
    }));
  },

  removeAsset: (id: string) => {
    set((state: AppState) => ({
      assets: state.assets.filter((a: Asset) => a.id !== id),
    }));
  },

  updateAsset: (assetData: Partial<Asset> & { id: string }) => {
    set((state: AppState) => ({
      assets: state.assets.map((a: Asset) =>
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
    set((state: AppState) => {
      const existingTag = state.tags.find((t: Tag) => t.name === tagName);
      if (existingTag) {
        return {
          tags: state.tags.map((t: Tag) =>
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
    set((state: AppState) => ({
      tags: state.tags.filter((t: Tag) => t.name !== tagName),
      assets: state.assets.map((a: Asset) => ({
        ...a,
        tags: a.tags.filter((t: string) => t !== tagName),
      })),
    }));
  },

  addLibrary: (library: Library) => {
    set((state: AppState) => ({
      libraries: [...state.libraries, library],
    }));
  },

  removeLibrary: (id: string) => {
    set((state: AppState) => ({
      libraries: state.libraries.filter((l: Library) => l.id !== id),
    }));
  },
}));
