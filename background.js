chrome.action.onClicked.addListener(async ({ id: tabId, url }) => {
  if (tabId == null) return;
  // 只操作这一次点击所在的主文档。开关状态随文档销毁，不依赖后台常驻。
  try {
    await chrome.scripting.executeScript({ target: { tabId }, files: ["dog.js"] });
    await chrome.action.setBadgeText({ tabId, text: "" });
    await chrome.action.setTitle({ tabId, title: "在当前网页显示或收起小柯基" });
  } catch {
    const title = url?.startsWith("file:")
      ? "请在扩展程序详情里开启「允许访问文件网址」"
      : "无法在此页面运行，请在普通网页上试试";
    await chrome.action.setBadgeText({ tabId, text: "!" }).catch(() => {});
    await chrome.action.setTitle({ tabId, title }).catch(() => {});
  }
});
