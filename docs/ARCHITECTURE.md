# 图库架构

[English](ARCHITECTURE.en.md)

## 原图与索引

`assets/` 保存原图、缩略图和姿势预览图。姿势卡片按机位读取 90 × 160 缩略图和 360 × 640 预览图，放大、下载和加入参考时使用 900 × 1600 原图。`data/catalog.json` 是 React 图鉴的读取入口，记录名称、用途、材质描述、参考出处和图像路径。三个分发索引供外部程序独立读取。服饰索引记录服装和配色，发型与头饰共用头部索引，姿势索引列出动作视角和拟拍图。数量与各索引链接见[图库首页](../README.md)。

`id` 用于关联原图、角色搭配及生图站记录；`display_code` 用于展示和搜索。每个类别和时期独立编号。读取图片时使用索引中的路径，部分目录保留了款式后缀。角色搭配表按素材 ID 引用条目，归朝、合并或删除素材时要同步核对这些引用。

## 页面与组合工作台

React、TypeScript、HeroUI 和 Tailwind CSS 构成界面。Vite 构建完成后将图库复制到 `dist/assets/`。

| 文件 | 职责 |
| --- | --- |
| `src/library.ts` 与 `src/App.tsx` | 读取目录，按类别、时期和编号排序，管理筛选、收藏和工作台选择。 |
| `src/components/ReferenceCard.tsx` 与 `ImagePreview.tsx` | 显示卡片、切换缩略图、打开大图，并传递所选视角。服饰和姿势卡主图为 9:16，头部卡预览区域为 4:5，完整原图等比展示。 |
| `src/components/Workbench.tsx` 与 `GenerateImage.tsx` | 管理姿势、服饰、发型配饰三个参考位置，收集人物照片和自定义内容，提交图片编辑请求。 |
| `src/hanfu-prompt.ts` 与 `src/image-options.ts` | 按参考图顺序组装提示词，提供造型预设、模型选项和输出尺寸。 |

收藏和用户主动保存的 API 配置使用当前站点的浏览器存储。筛选、已选参考和上传照片属于当前页面会话。生图时浏览器向用户配置的服务发送提示词与参考图。

## 同步与验证

1. 在源库保存独立原图并登记索引，向生图站导入对应记录与派生图。服饰和头部素材各用一张正面原图，姿势使用五个视角及拟拍图。
2. 两边的在用 ID 和视角一致后，启动本地生图站，使 `http://localhost:3100/api/hanfu` 可访问。在图库根目录运行 `python3 tools/sync_library.py`，从本地站点刷新公开索引和造型档案中的名称、展示编号及筛选字段。缺图或 ID 不匹配时，先核对导入和下架记录。
3. 运行 `pnpm verify:assets` 核对路径、尺寸和孤立文件，运行 `pnpm verify:coverage` 核对角色、朝代与素材引用。页面或提示词变更后运行 `pnpm build`。衣片连接、手脚姿态和历史依据另行逐图检查。[制作规范](guides/dynasty-reference-workflow.md)
