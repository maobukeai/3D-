# 猫步素材管理 - UI 界面预览说明

## 🎨 整体布局

```
┌─────────────────────────────────────────────────────────────┐
│                    猫步素材管理 v0.1.0                        │
├──────────────────┬──────────────────────────────────────────┤
│                  │                                          │
│   素材网格浏览器   │           3D 预览窗口                      │
│   (左侧边栏)      │                                          │
│   320px 宽        │     ┌─────────────────────────────┐      │
│                  │     │                             │      │
│ ┌──────────────┐ │     │    [3D 场景渲染区域]           │      │
│ │ 🔍 搜索...   │ │     │                             │      │
│ └──────────────┘ │     │    • 模型/贴图实时预览        │      │
│                  │     │    • OrbitControls 旋转缩放   │      │
│ ┌───┐ ┌───┐ ┌──┐ │     │    • 网格地面 + 坐标轴        │      │
│ │📦 │ │🖼️│ │📦│ │     │                             │      │
│ │立方│ │木纹│ │球体│ │     │         [重置视图] ←右上角   │      │
│ │体  │ │    │ │    │ │     │                             │      │
│ └───┘ └───┘ └──┘ │     │                             │      │
│                  │     └─────────────────────────────┘      │
│ ┌───┐ ┌───┐ ┌──┐ │                                          │
│ │...│ │...│ │...│ │     示例模型_立方体                     │
│ └───┘ └───┘ └──┘ │     12 面 • 8 顶点  ←左下角信息栏          │
│                  │                                          │
│                  │                                          │
├──────────────────┴──────────────────────────────────────────┤
│  3 / 3 个素材           已选择：示例模型_立方体                │
└─────────────────────────────────────────────────────────────┘
```

## 📋 核心模块说明

### 1. 素材网格浏览器 (AssetGrid.tsx)

**功能特性：**
- 🔍 实时搜索过滤
- 📱 响应式网格布局 (自动适应宽度)
- 🎯 选中高亮 (蓝色边框 + 深色背景)
- 🖱️ Hover 交互效果
- 📊 状态栏显示数量统计

**UI 元素：**
```
┌─────────────────────────┐
│ 🔍 搜索素材...          │ ← 搜索输入框
├─────────────────────────┤
│ ┌───────┐ ┌───────┐     │
│ │  📦   │ │  🖼️   │     │ ← 缩略图区域
│ │立方体 │ │木纹   │     │   • 模型: 📦
│ │1.0 KB │ │512 KB │     │   • 贴图: 🖼️
│ └───────┘ └───────┘     │   • 材质: 🎨
│                         │   • HDR:  🌅
│ ┌───────┐               │
│ │  📦   │ ← 选中状态    │
│ │球体   │   蓝色边框     │
│ │2.0 KB │   深蓝背景     │
│ └───────┘               │
├─────────────────────────┤
│ 3 / 3 个素材             │ ← 状态栏
└─────────────────────────┘
```

### 2. 3D 预览窗口 (Viewer3D.tsx)

**功能特性：**
- 🎮 Three.js 实时渲染
- 🔄 OrbitControls (旋转/平移/缩放)
- 💡 PBR 光照系统 (环境光 + 方向光)
- 📐 网格地面 + 坐标轴辅助
- 🖼️ 支持 GLB/GLTF/OBJ/纹理格式

**UI 元素：**
```
┌─────────────────────────────────────┐
│                    ┌───────────┐    │ ← 右上角工具栏
│                    │ 重置视图  │    │
│                                     │
│         [3D 渲染画布]                │
│                                     │
│    • 灰色网格地面 (10x10)            │
│    • XYZ 坐标轴 (红绿蓝)             │
│    • 模型居中显示                    │
│                                     │
│ ┌─────────────────────────────┐     │ ← 左下角信息
│ │ 示例模型_立方体              │     │
│ │ 12 面 • 8 顶点                │     │
│ └─────────────────────────────┘     │
└─────────────────────────────────────┘
```

**加载状态：**
```
┌─────────────────────────────────────┐
│                                     │
│           加载中...                 │ ← 居中显示
│                                     │
└─────────────────────────────────────┘
```

**错误状态：**
```
┌─────────────────────────────────────┐
│                                     │
│    ╔═══════════════════════╗        │
│    ║ Failed to load asset  ║        │ ← 半透明黑底红字
│    ╚═══════════════════════╝        │
│                                     │
└─────────────────────────────────────┘
```

### 3. 数据库服务 (database.ts)

**SQLite 表结构：**
```sql
-- 素材表
CREATE TABLE assets (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_type TEXT NOT NULL,      -- model_3d/texture/material/hdr
  thumbnail_path TEXT,
  tags TEXT DEFAULT '[]',       -- JSON 数组
  metadata TEXT NOT NULL,       -- JSON 对象
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- 标签表
CREATE TABLE tags (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  color TEXT NOT NULL,          -- HSL 颜色
  asset_count INTEGER DEFAULT 0
);

-- 库表
CREATE TABLE libraries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  root_path TEXT NOT NULL,
  asset_count INTEGER DEFAULT 0,
  last_scan_at INTEGER
);
```

### 4. 状态管理 (appStore.ts)

**Zustand Store 结构：**
```typescript
{
  // 数据
  assets: Asset[],          // 所有素材
  tags: Tag[],              // 标签列表
  libraries: Library[],     // 库列表
  selectedAssetId: string|null,  // 当前选中
  searchQuery: string,      // 搜索关键词
  filterTags: string[],     // 过滤标签
  
  // 操作
  addAsset/removeAsset/updateAsset
  selectAsset/setSearchQuery
  addTag/removeTag
  addLibrary/removeLibrary
}
```

## 🎯 配色方案

| 用途 | 颜色值 | 说明 |
|------|--------|------|
| 背景主色 | `#1e1e1e` | 应用整体背景 |
| 侧边栏背景 | `#2a2a2a` | 素材网格区域 |
| 卡片背景 | `#333333` | 素材卡片默认 |
| 选中背景 | `#3a5c8a` | 选中素材卡片 |
| 悬停背景 | `#404040` | 鼠标悬停效果 |
| 边框颜色 | `#3a3a3a` | 分割线/边框 |
| 强调蓝色 | `#4a9eff` | 选中边框高亮 |
| 文字主色 | `#ffffff` | 主要文字 |
| 文字次要 | `#888888` | 状态栏/提示 |
| 错误红色 | `#ff6b6b` | 错误提示 |

## 📦 支持的文件类型

| 类型 | 扩展名 | 图标 | 预览方式 |
|------|--------|------|----------|
| 3D 模型 | .glb, .gltf | 📦 | Three.js GLTFLoader |
| 3D 模型 | .obj | 📦 | Three.js OBJLoader |
| 贴图 | .png, .jpg, .webp | 🖼️ | 平面几何体展示 |
| 材质 | .mtl, .mat | 🎨 | 待实现 |
| HDR | .hdr, .exr | 🌅 | 待实现 |

## 🚀 下一步开发计划

1. **Tauri 集成** - 添加 src-tauri 目录，配置 Rust 后端
2. **文件系统 API** - 实现文件夹扫描、文件监控
3. **真实模型加载** - 替换示例几何体为实际文件加载
4. **缩略图生成** - 使用无头渲染或系统缩略图
5. **拖拽导入** - 支持拖拽文件到窗口
6. **元数据提取** - 解析面数/顶点数/贴图路径
7. **标签管理 UI** - 添加标签面板和批量 tagging
8. **库管理** - 多库支持和文件夹映射

## 💻 Windows 开发指南

```bash
# 1. 克隆项目后安装依赖
cd maobu-assets
npm install

# 2. 开发模式运行 (Web)
npm run dev

# 3. 初始化 Tauri
npm install -D @tauri-apps/cli@latest
npx tauri init
# 按提示配置:
#   - App name: 猫步素材管理
#   - Identifier: com.maobu.assets
#   - Frontend dist: ../dist
#   - Dev command: npm run dev
#   - Build command: npm run build

# 4. 开发模式运行 (桌面应用)
npx tauri dev

# 5. 构建 Windows 安装包
npx tauri build
# 输出位置：src-tauri/target/release/bundle/msi/
```

---

*猫步素材管理 © 2024 - 专业的 3D 素材管理解决方案*
