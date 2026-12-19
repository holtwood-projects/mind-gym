**English** | [中文](#chinese)

<a id="top"></a>

# Mind Gym

A small cognitive-training PWA that runs entirely in the browser. It includes pair matching, N-back, daily challenges, and recall quizzes. There is no backend; training data stays in local storage.

[Play online](https://holtwood-projects.github.io/mind-gym/) · [Report an issue](https://github.com/holtwood-projects/mind-gym/issues)

![Mind Gym: N-back training in the browser](./assets/screenshot-2.png)

## Training modes

- **Classic pairs**: flip cards and find matching pairs. Several board sizes are available, with optional timing and adaptive difficulty.
- **N-back**: press `J` when the current symbol matches the one N steps back.
- **Daily challenge**: for a given date, difficulty, and theme, everyone gets the same fixed exercises, useful for keeping a practice streak.
- **Recall quiz**: after a pairs round, review the cards again. Weak items are scheduled with the FSRS-4.5 algorithm.

Card themes include emoji, numbers, letters, geometric shapes, and solid colors.

## Controls

The game works with touch, mouse, and keyboard.

| Key               | Action                                  |
| ----------------- | --------------------------------------- |
| `↑` `↓` `←` `→`   | Move the cursor                         |
| `Enter` / `Space` | Flip the selected card                  |
| `N`               | Start a new round                       |
| `P`               | Pause or resume                         |
| `H`               | Use a hint                              |
| `J`               | Answer “same as N steps back” in N-back |
| `Esc`             | Close dialogs and panels                |

## Offline use and privacy

Mind Gym is an offline-first PWA. You can install it from Chrome or Edge on desktop, or add it to the home screen on iOS and Android. Training history, mastery data, and achievements are stored in the browser's `localStorage`; settings also include JSON import/export for backup.

## Run locally

The app is plain JavaScript and does not use a bundler.

```bash
git clone https://github.com/holtwood-projects/mind-gym.git
cd mind-gym

npm install
npm run dev          # http://localhost:3000
```

Any static file server works too:

```bash
npx serve .
# or: python3 -m http.server 3000
```

## License

[MIT](LICENSE)

---

<a id="chinese"></a>
[English](#top) | **中文**

# Mind Gym

一个纯浏览器端的小型认知训练 PWA，包含经典配对、N-back、每日挑战和回忆测验。项目没有后端，训练数据只保存在本地浏览器里。

[在线试玩](https://holtwood-projects.github.io/mind-gym/) · [报告问题](https://github.com/holtwood-projects/mind-gym/issues)

![Mind Gym：浏览器中的 N-back 训练](./assets/screenshot-2.png)

## 训练模式

- **经典配对**：翻牌找相同图案。可选多种盘面、计时模式和自适应难度。
- **N-back**：当前图案和 N 步前相同时按 `J` 判断。
- **每日挑战**：同一天、同一难度和主题下，所有人得到同一套固定题目，适合连续打卡。
- **回忆测验**：配对局结束后再认一遍卡牌，薄弱项目会按 FSRS-4.5 算法安排复习。

卡牌主题可以切换成 emoji、数字、字母、几何图形或纯色块。

## 操作方式

支持触屏、鼠标和键盘。

| 按键              | 作用                            |
| ----------------- | ------------------------------- |
| `↑` `↓` `←` `→`   | 移动光标                        |
| `Enter` / `Space` | 翻开当前卡牌                    |
| `N`               | 开始新一局                      |
| `P`               | 暂停或继续                      |
| `H`               | 使用提示                        |
| `J`               | 在 N-back 中判断“与 N 步前相同” |
| `Esc`             | 关闭弹窗或面板                  |

## 离线与隐私

Mind Gym 是离线优先的 PWA。桌面端 Chrome / Edge 可以直接安装，手机端可以添加到主屏幕。训练记录、掌握程度和成就都保存在浏览器的 `localStorage` 里；设置页也提供 JSON 导入导出，方便备份。

## 本地运行

项目使用原生 JavaScript，没有打包器。

```bash
git clone https://github.com/holtwood-projects/mind-gym.git
cd mind-gym

npm install
npm run dev          # 访问 http://localhost:3000
```

也可以用任意静态服务器：

```bash
npx serve .
# 或：python3 -m http.server 3000
```

## 许可证

[MIT](LICENSE)
