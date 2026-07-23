# 猫步素材管理 - 架构设计文档

## 🏗️ 架构师视角的系统设计

### 核心设计理念
1. **本地优先 (Local-First)**: 所有数据存储在本地，支持离线使用
2. **异步管道**: 文件扫描、缩略图生成、索引构建全部异步非阻塞
3. **虚拟渲染**: 无论多少素材都只渲染可视区域，保持 DOM 节点 < 100
4. **Rust 内核**: 关键性能路径使用 Rust 实现 (文件扫描、缩略图生成、全文检索)

---

## 📐 技术架构图

```
┌─────────────────────────────────────────────────────────────┐
│                     Tauri v2 窗口层                          │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              React 19 + TypeScript                   │    │
│  │  ┌──────────┬──────────┬──────────┐                 │    │
│  │  │ 模型工作区│ 材质工作区│ 图片工作区│                 │    │
│  │  │ (Virtual)│ (Virtual)│(Masonry) │                 │    │
│  │  └──────────┴──────────┴──────────┘                 │    │
│  │         Zustand 状态管理 + 虚拟滚动                   │    │
│  └─────────────────────────────────────────────────────┘    │
│                          ↕ IPC                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                  Rust 后端服务                       │    │
│  │  ┌─────────┬─────────┬─────────┬─────────────┐     │    │
│  │  │ FS 扫描  │缩略图生成│ SQLite  │ Tantivy 检索 │     │    │
│  │  │ (async) │ (GPU加速) │ (WAL 模式)│ (全文索引)   │     │    │
│  │  └─────────┴─────────┴─────────┴─────────────┘     │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 性能优化策略

### 1. 虚拟滚动 (Virtual Scrolling)
- **原理**: 只渲染可视区域 + 预加载 10 个项目
- **效果**: 10 万条数据仍保持 60FPS
- **实现**: `VirtualGrid.tsx` 组件

### 2. 三级缓存系统
```
L1: 内存缓存 (LRU, 200MB) → 缩略图 Base64
L2: IndexedDB → 中等分辨率预览图
L3: 文件系统 → 原始文件 + 缩略图缓存目录
```

### 3. 异步导入管道
```
文件拖拽 → 消息队列 → Rust Worker → 
  ├─ 元数据提取 (并行)
  ├─ 缩略图生成 (GPU 加速)
  ├─ 全文索引 (tantivy)
  └─ SQLite 插入 (批量事务)
```

### 4. 懒加载详情
- 列表只显示轻量级 `AssetMeta`
- 选中时才加载 `ModelDetails/MaterialDetails`
- 3D 模型按需加载 GLTF

---

## 📁 项目结构

```
maobu-assets/
├── src/
│   ├── components/
│   │   ├── VirtualGrid.tsx       # 虚拟滚动核心
│   │   ├── WorkspaceSwitcher.tsx # Apple 风格分段控制器
│   │   ├── ModelWorkspace.tsx    # 模型工作区
│   │   ├── MaterialWorkspace.tsx # 材质工作区 (PBR 四通道)
│   │   └── ImageWorkspace.tsx    # 图片工作区 (瀑布流)
│   ├── stores/
│   │   └── workspaceStore.ts     # Zustand 状态管理
│   ├── types/
│   │   └── core.ts               # TypeScript 类型定义
│   ├── styles/
│   │   └── apple.css             # Apple 风格 UI
│   └── App.tsx                   # 主应用入口
├── src-tauri/                    # Rust 后端 (待实现)
│   ├── src/
│   │   ├── scanner.rs            # 文件扫描器
│   │   ├── thumbnail.rs          # 缩略图生成
│   │   └── db.rs                 # SQLite 操作
│   └── Cargo.toml
└── package.json
```

---

## 🚀 性能指标目标

| 指标 | 目标值 | 实现方式 |
|------|--------|----------|
| 启动时间 | < 1.5s | 懒加载 + 预编译 |
| 万级素材浏览 | 60FPS | 虚拟滚动 |
| 内存占用 | < 300MB | LRU 缓存 + 及时释放 |
| 搜索响应 | < 50ms | Tantivy 全文索引 |
| 缩略图生成 | < 100ms/个 | Rust + GPU 加速 |

---

## 🛠️ 下一步开发计划

### Phase 1: Tauri 集成
1. 初始化 Tauri v2 项目
2. 实现 Rust 文件扫描器
3. 集成 SQLite (rusqlite)
4. 实现 IPC 通信

### Phase 2: 性能优化
1. Web Worker 数据处理
2. IndexedDB 缓存层
3. 懒加载 3D 模型
4. 后台导入队列

### Phase 3: 高级功能
1. 标签系统 + 智能分类
2. 文件夹监控 (notify crate)
3. 拖拽导出到 DCC 软件
4. 云同步 (可选)

---

## 💻 Windows 开发指南

```bash
# 1. 安装依赖
npm install

# 2. 安装 Tauri CLI
npm install -D @tauri-apps/cli@latest

# 3. 初始化 Tauri
npx tauri init

# 4. 开发模式
npx tauri dev

# 5. 构建安装包
npx tauri build
```

**系统要求:**
- Node.js 18+
- Rust 1.70+
- Visual Studio Build Tools 2022
- Windows 10/11

---

*架构设计：本地优先 + 异步管道 + 虚拟渲染 = 企业级性能表现*
