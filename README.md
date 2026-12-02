# 长安古韵 · 西安 3D 宗教古迹数字地图（Demo 展示版）

> **Xi'an 3D Heritage Map & Procedural Ancient Temple Virtual Tour (Demo)**  
> 高德 3D 城市数字地图 × Three.js 程序化古刹三维漫游在线 Demo。

🌐 **在线预览（GitHub Pages）**：[https://wl1423465-sudo.github.io/xian-3d-map/](https://wl1423465-sudo.github.io/xian-3d-map/)

---

## 一、Demo 版体验内容

本公开仓库为轻量化 **MIT 开源 Demo 展示版**，包含城市地图导览框架与 **2 座精选 3D 数字古刹**：

- **广仁寺**（`guangren-temple-vr/`）— 藏传格鲁派汉藏合璧金顶、转经筒与大殿漫游（支持免高德 Key 直接体验）
- **卧龙寺**（`wolong-temple-vr/`）— 汉传禅宗三路格局、碑刻与 `1900` 历史复原模式（支持免高德 Key 直接体验）
- **西安 3D 城市主图（`index.html`）**：高德 3D 建筑交互导览、23 处古迹双维筛选与主题巡游路线（未配置高德 Key 时自动提供 3D 古刹直达入口）。

---

## 二、本地预览与高德 Key 配置

1. 本仓库为纯静态站点，克隆后可直接启动静态服务体验 2 座 3D 古刹：

```bash
python -m http.server 8765
# 浏览器访问 http://127.0.0.1:8765/
```

2. 如需启用宏观高德 3D 城市底图与路线规划，复制示例配置文件并填入你自己的高德 JS API 2.0 Key 与安全密钥（`js/map-config.js` 已加入 `.gitignore`，不会被提交）：

```bash
cp js/map-config.example.js js/map-config.js
```

---

## 三、开源协议

本项目采用 [MIT License](./LICENSE) 开源许可协议。
