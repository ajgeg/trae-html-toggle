# trae-html-toggle

给 HTML 文件加一个类似 Markdown 的「源码 / 渲染」切换入口：编辑器标题栏眼睛按钮、快捷键与右键菜单，在文本编辑器与 [Office Viewer](https://marketplace.visualstudio.com/items?itemName=cweijan.vscode-office) 的 HTML 渲染视图之间切换。

## 功能

- 编辑器标题栏眼睛图标，一键切换当前 HTML 文件的打开方式
- 快捷键 `Ctrl+Alt+H`
- 编辑器右键菜单「HTML: 切换源码/渲染」，命令面板同名命令
- 内置 **HTML Toggle** 输出通道，记录每次切换的视图类型与错误堆栈，便于排查

## 环境要求

- Trae 或 VS Code 1.90 及以上
- 已安装 **Office Viewer**（扩展 ID `cweijan.vscode-office`）。本扩展复用它注册的 HTML 自定义编辑器（`cweijan.htmlViewer`），不自带渲染引擎；该依赖已在 `extensionDependencies` 中声明，正常安装时会自动检查

## 已知限制（请在安装前阅读）

Office Viewer 的 HTML Viewer 是以 `customEditor` 且 `priority: "option"` 注册的，不是 Markdown Viewer 那样的默认编辑器。因此在 **Trae 中，切换会以新开标签页的形式呈现渲染视图，与源码标签页并存，无法像 Markdown 一样在同一个标签页内就地替换**。这是宿主对 customEditor 的处理机制决定的，扩展侧无法绕过；标准 VS Code 上的表现可能不同。

如果不能接受双标签页形态，本扩展可能不适合你。

## 安装方式

本扩展未上架官方扩展市场，请通过 VSIX 安装。

1. 从 [GitHub Releases](https://github.com/ajgeg/trae-html-toggle/releases) 下载最新的 `trae-html-toggle-<版本>.vsix`
2. 打开扩展面板（`Ctrl+Shift+X`），点击右上角 `…` → **从 VSIX 安装… / Install from VSIX…**
3. 选中文件后执行一次 **重载窗口 / Reload Window**

> 升级提示：早期本机测试版的发布者为 `local`（扩展 ID `local.trae-html-toggle`），与正式版 `ajgeg.trae-html-toggle` 会被识别为两个扩展。安装正式版前请先卸载旧的 local 版本，避免命令重复。

## 使用方式

- 打开任意 `.html` 文件，点击标题栏的眼睛图标
- 或按 `Ctrl+Alt+H`
- 或右键编辑器 → **HTML: 切换源码/渲染**

切换命令根据当前标签页是否为渲染视图自动决定目标：渲染态切回文本编辑器（`default`），文本态切到 Office Viewer 渲染视图。命令本身也接受 `.htm`、`.xhtml` 文件（通过命令面板触发时生效），标题栏按钮与快捷键的显示条件目前限定 `.html`。

## 工作原理

扩展本身不解析、不渲染 HTML，只做编辑器切换编排：

1. 读取活动标签页的 `tab.input.viewType`，判断当前是文本编辑器还是 `cweijan.htmlViewer`
2. 调用内置命令 `vscode.openWith`，目标视图类型在 `default` 与 `cweijan.htmlViewer` 之间二选一
3. 非 HTML 标签页直接跳过并写入日志，不弹错误通知

## 本地构建

```bash
npm i -g @vscode/vsce
vsce package --no-dependencies
```

生成的 `.vsix` 按上文步骤安装即可，构建产物已被 `.gitignore` 忽略，不会进入版本库。

## 许可证

[MIT](./LICENSE)
