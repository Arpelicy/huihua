# 高仿真试戴界面

指尖灵感 AI 美甲 · 高仿真试戴前端原型

## 一键运行

直接用浏览器打开 `高仿真试戴_standalone.html` 即可，**无需安装任何依赖、无需服务器**。

```
双击 高仿真试戴_standalone.html → 浏览器打开 → 完成
```

## 文件说明

| 文件 | 说明 |
|------|------|
| `高仿真试戴_standalone.html` | ⭐ 单文件离线版（推荐），所有资源已内联 |
| `高仿真试戴.html` | 源文件（需配合 `_ds/` 和 `assets/` 目录） |
| `_ds/` | 指尖灵感设计系统（组件库 + Token） |
| `assets/` | 美甲图片素材 |
| `App.jsx` / `*.jsx` | React 组件源码 |

## 推送到此仓库

```bash
# 1. 克隆空仓库
git clone https://github.com/Arpelicy/huihua.git
cd huihua

# 2. 把下载解压的项目文件复制进来
cp -r /path/to/下载的文件夹/* .

# 3. 提交推送
git add .
git commit -m "feat: 高仿真试戴 UI — 完整原型"
git push origin main
```

## 功能概览

- **上传手图** — 对准线框上传手部照片
- **选款（1–4 款）** — 从款式库选择美甲样式
- **一键生成** — AI 合成试戴效果（进度条 + 约 3–4 分钟提示）
- **结果查看** — 纯净图片展示，无叠层干扰
- **重新生成** — 对同款重新生成
- **我想做 / 我确定做** — 生成后快速收藏或确认

## 技术栈

- React 18 (Babel 内联编译，无构建工具)
- 指尖灵感设计系统 v1.0.1
- 纯静态 HTML，可托管于任意静态服务（GitHub Pages / Vercel / Nginx）
