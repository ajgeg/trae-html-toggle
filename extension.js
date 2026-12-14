const vscode = require('vscode');

// 复用 Office Viewer(cweijan.vscode-office) 注册的 HTML 自定义编辑器
const RENDER_VIEW_TYPE = 'cweijan.htmlViewer';
const HTML_EXTENSIONS = ['.html', '.htm', '.xhtml'];
const OUTPUT_CHANNEL_NAME = 'HTML Toggle';

let channel;

function log(msg) {
  if (!channel) {
    channel = vscode.window.createOutputChannel(OUTPUT_CHANNEL_NAME);
  }
  channel.appendLine(`[${new Date().toISOString()}] ${msg}`);
}

function isHtmlFile(uri) {
  return !!uri && HTML_EXTENSIONS.some((ext) => uri.fsPath.toLowerCase().endsWith(ext));
}

async function toggleHtmlEditor() {
  try {
    const group = vscode.window.tabGroups.activeTabGroup;
    const tab = group && group.activeTab;
    const uri = tab && tab.input && tab.input.uri;
    if (!tab || !uri || !isHtmlFile(uri)) {
      log(`skip: not an HTML tab (tab=${!!tab}, uri=${uri && uri.fsPath})`);
      return;
    }

    // 渲染态(自定义编辑器)的 input 带 viewType；文本编辑器无 viewType
    const currentViewType = tab.input.viewType;
    const isRenderMode = currentViewType === RENDER_VIEW_TYPE;
    const targetViewType = isRenderMode ? 'default' : RENDER_VIEW_TYPE;
    log(`switch ${uri.fsPath}: ${currentViewType || 'text'} -> ${targetViewType}`);

    // 与 Office Viewer 的 Markdown 切换完全一致：裸调 openWith，由平台就地替换当前 tab
    await vscode.commands.executeCommand('vscode.openWith', uri, targetViewType);
    log('switch done');
  } catch (err) {
    const detail = err && err.stack ? err.stack : String(err);
    log(`ERROR: ${detail}`);
    vscode.window.showErrorMessage(`HTML 切换失败：${err && err.message ? err.message : err}（详见输出面板 ${OUTPUT_CHANNEL_NAME}）`);
  }
}

function activate(context) {
  log('extension activated');
  const disposable = vscode.commands.registerCommand('traeHtmlToggle.toggle', toggleHtmlEditor);
  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
