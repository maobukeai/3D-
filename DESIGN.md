# 猫步素材管理 (Catwalk Asset Manager) - 架构与实施方案规格书

## 一、 执行摘要与产品定位

**猫步素材管理 (Catwalk Asset Manager)** 是一款专为 Windows 平台（兼顾跨平台扩展）打造的高性能 **3D模型、材质贴图及 2D 图片素材管理软件**。
软件旨在为 3D 设计师、CG 艺术家、游戏美术开发团队提供极速检索、实时 3D 预览、AI 智能识别标注、语义搜索及材质管理的一站式 DAM (Digital Asset Management) 解决方案。

---

## 二、 核心功能模块与技术选型

### 1. 架构方案 (Desktop + Web Engine)
- **桌面壳/运行时**：Tauri / Electron (支持轻量化内存占用与本地 OS API 文件访问)
- **UI 前端框架**：React + TypeScript + Vite + Zustand (Apple 风格极简设计与三工作区模式)
- **3D 渲染与预览引擎**：Three.js / WebGL，集成 `GLTFLoader` / `OBJLoader` / `FBXLoader` 等
- **文件解析层**：集成 Assimp / AssetKit 开源解析库，支持 40+ 种 3D 格式 (glTF 2.0, OBJ+MTL, FBX, STL, PLY, Collada)
- **数据库与向量存储**：
  - 本地元数据：SQLite / sql.js (轻量级嵌入式数据库)
  - 向量搜索索引：Milvus / Faiss / Annoy (支持 CLIP 多模态特征向量及高维相似度快速检索)

---

## 三、 数据集与 AI 训练资源

### 1. 核心开源数据集
| 数据集名称 | 授权许可 | 内容规模 | 适用任务 |
| :--- | :--- | :--- | :--- |
| **Objaverse** | CC BY | ~80万 3D 模型与文本描述 | 文本驱动 3D 检索与生成、自动标注 |
| **ModelNet40 / ShapeNet** | 学术 / CC BY-NC | 12K~51K CAD 模型 | 3D 几何分类与特征提取 |
| **AmbientCG** | CC0 (公有领域) | 2000+ 高清 PBR 贴图 | 纹理贴图合成、生成与材质拟合 |
| **COCO / OpenImages** | CC BY | 数十万~数百万级图像 | 目标检测、自动分割与特征标注 |

---

## 四、 AI 模型与工具链集成

1. **多模态视觉检索**：内置 OpenCLIP / CLIP 提取图文与模型截图特征，对接 Milvus 向量库，检索延迟 `<50ms`。
2. **自动分割与标注**：结合 YOLOv5/YOLOX 与 Segment Anything (SAM) 实现素材主体的自动分类与分割标注。
3. **AI 纹理与 3D 生成扩展**：预留 Stable Diffusion (SD) 与 Hunyuan3D / StableFast3D 接口，支持贴图生成与模型预览重建。

---

## 五、 UI/UX 设计规范与交互架构

### 1. 三大工作区架构
- **模型工作区 (Model Workspace)**：支持 3D 大卡片预览、多边形/顶点数标注、视口实时旋转缩放与材质替换。
- **贴图工作区 (Material Workspace)**：PBR 4通道 (Albedo, Normal, Roughness, Metalness) 缩放网格排版。
- **图片工作区 (Image Workspace)**：高性能瀑布流 (Masonry) 排版，支持色调与分辨率筛选。

### 2. 交互流程图 (Mermaid)

```mermaid
flowchart TD
    A[启动应用] --> B{选择工作区}
    B -- 3D模型 --> C[模型库视图]
    B -- PBR材质 --> D[材质库视图]
    B -- 2D图片 --> E[图片库视图]
    C & D & E --> F[显示资源列表 / 虚拟网格]
    F --> G[多模态/语义/属性筛选]
    G --> F
    F --> H[点击素材: 打开 3D/2D 视口预览]
    H --> I[编辑元数据 / 标注 / 导出]
```

---

## 六、 开源合规与商业安全

1. **许可证隔离**：严禁混用 GPL 与商业闭源逻辑；第三方库使用 MIT / Apache-2.0 / CC0 商业友好许可。
2. **训练素材合规**：素材标注严格排除带 `NoAI` 标签的资源，建立完整的数据溯源库 (Data Provenance Checklist)。

---

## 七、 项目实施路线图

```mermaid
gantt
    title 猫步素材管理 (Catwalk Asset Manager) 研发实施计划
    dateFormat  YYYY-MM-DD
    section MVP 基础建设
      架构设计与 UI 规范规范化    :done, 2026-07-23, 1d
      核心脚手架搭建与工作区划分   :active, 2026-07-24, 7d
      Three.js 3D 渲染与三工作区功能 : 2026-07-31, 10d
    section 智能检索引擎
      SQLite 与 Milvus 检索集成   : 2026-08-10, 10d
      OpenCLIP 特征向量抽取服务   : 2026-08-20, 10d
    section 扩展与生态
      Blender / DCC 插件对接      : 2026-08-30, 15d
```
