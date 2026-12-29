# REDLINE · 刹车大师

**[▶ 在线试玩](https://bufan1024.github.io/redline-brake-game/)** · 从 100 km/h 刹停到 0，你能跑进 4.2 秒吗？

按住空格或屏幕踏板加力，松开减力。小心，踩到 1600 N 踏板就会断。成功后点「分享成绩卡」，即可复制图片、保存 PNG 或复制挑战链接。朋友扫码就能挑战你的用时。

## 运行截图

桌面端：

[![REDLINE 刹车大师桌面端运行截图](docs/screenshots/desktop.jpg)](https://bufan1024.github.io/redline-brake-game/)

手机端：

<a href="https://bufan1024.github.io/redline-brake-game/"><img src="docs/screenshots/mobile.jpg" alt="REDLINE 刹车大师手机端运行截图" width="340" /></a>

## GitHub Pages

推送到 `main` 会通过 GitHub Actions 自动测试并部署。网站仅发布运行所需的 HTML、CSS、JavaScript 与图标；本地启动服务和测试文件保留在源码仓库中。

## 启动

不需要安装依赖，需要 Node.js 18 或更新版本：

```sh
npm start
```

打开 http://127.0.0.1:4173。可以用 `PORT=8080 npm start` 更换端口。

## 玩法

- 点击「开始挑战」，倒计时后车辆自动加速。
- 首次达到 100 km/h 时开始计时，提前刹车会失败。
- 按住屏幕踏板或空格增加力度，松开后力度逐渐回落。
- 控制力度在 1600 N 以下，尽快刹停到 0。总成绩包含反应时间。
- `R` 重试，`P` / `Esc` 暂停，`M` 切换声音。切换窗口自动暂停。

成功成绩保存在当前浏览器的 localStorage，显示本地 TOP 50 和个人最佳。在[本地记录](https://bufan1024.github.io/redline-brake-game/?records=1)里点任意一行的「分享」，就能取出那次的成绩卡。关闭卡片即可回到原来的位置。

成绩卡和二维码在浏览器内生成，二维码使用 [Nayuki 的 QR Code 生成器](https://www.nayuki.io/page/qr-code-generator-library)（[MIT 许可](assets/qrcodegen.mjs)）。挑战链接只携带所选成绩的用时，不写入对方的记录。

## 验证

```sh
npm test
```

游戏使用原生 HTML、CSS、JavaScript、Canvas 与 Web Audio，赛道动画和驾驶舱由代码绘制。字体由 Google Fonts 提供，离线时使用本机字体。物理为游戏化简化模型。

刹停计时玩法参考了 [breakbreak.app](https://breakbreak.app/)。

已验证 13 项物理测试；在浏览器中完成倒计时、提前刹车失败、1600 N 踏板断裂、真实键盘控力停车、成绩保存与刷新恢复、暂停／继续、说明弹窗以及 390×844 和 375×667 手机布局检查。浏览器实测一次正常刹停为 4.168 秒，反应时间 0.081 秒，峰值力度 1354 N。
