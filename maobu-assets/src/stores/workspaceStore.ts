/**
 * 工作区状态管理
 * 采用轻量级 Zustand，支持三个工作区切换
 */
import { create } from 'zustand';
import type { AssetType, ViewState, PerformanceConfig, DEFAULT_PERF_CONFIG } from '../types/core';

interface WorkspaceState extends ViewState {
  // Actions
  setWorkspace: (workspace: AssetType | 'all') => void;
  setSearchQuery: (query: string) => void;
  toggleSelection: (id: string) => void;
  clearSelection: () => void;
  setViewMode: (mode: 'grid' | 'list' | 'masonry') => void;
  setSort: (by: 'date' | 'name' | 'size', order: 'asc' | 'desc') => void;
  
  // 性能配置 (只读)
  perfConfig: PerformanceConfig;
}

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  // Initial State
  currentWorkspace: 'all',
  searchQuery: '',
  selectedIds: new Set(),
  viewMode: 'grid',
  sortBy: 'date',
  sortOrder: 'desc',
  perfConfig: DEFAULT_PERF_CONFIG,

  // Actions
  setWorkspace: (workspace) => set({ 
    currentWorkspace: workspace,
    selectedIds: new Set() // 切换工作区时清空选择
  }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  toggleSelection: (id) => set((state) => {
    const newSet = new Set(state.selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    return { selectedIds: newSet };
  }),
  
  clearSelection: () => set({ selectedIds: new Set() }),
  
  setViewMode: (mode) => set({ viewMode: mode }),
  
  setSort: (by, order) => set({ sortBy: by, sortOrder: order }),
}));
