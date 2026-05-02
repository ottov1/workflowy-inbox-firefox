const API_URL = "https://workflowy.com/api/v1/nodes";
const FLASH_MS = 2500;

let flashTimer = null;

function escapeMarkdown(text) {
  return text.replace(/([\\\[\]()`*_])/g, "\\$1");
}

function flash(kind, tooltip) {
  const styles = {
    success: { text: "✓", bg: "#2e8b3d" },
    error:   { text: "!", bg: "#c62828" }
  };
  const { text, bg } = styles[kind];

  browser.action.setBadgeText({ text });
  browser.action.setBadgeBackgroundColor({ color: bg });
  if (browser.action.setBadgeTextColor) {
    browser.action.setBadgeTextColor({ color: "#ffffff" });
  }
  if (tooltip) browser.action.setTitle({ title: tooltip });

  if (flashTimer) clearTimeout(flashTimer);
  flashTimer = setTimeout(() => {
    browser.action.setBadgeText({ text: "" });
    browser.action.setTitle({ title: "Send to Workflowy Inbox" });
    flashTimer = null;
  }, FLASH_MS);
}

async function sendToInbox(tab) {
  const { apiKey } = await browser.storage.local.get("apiKey");
  if (!apiKey) {
    await browser.runtime.openOptionsPage();
    flash("error", "Workflowy API key not set");
    return;
  }

  const title = (tab.title || tab.url || "Untitled").trim();
  const url = tab.url;
  if (!url) {
    flash("error", "Tab has no URL");
    return;
  }

  const name = `[${escapeMarkdown(title)}](${url})`;

  let res;
  try {
    res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({ parent_id: "inbox", name, position: "top" })
    });
  } catch (e) {
    flash("error", `Request failed: ${e.message || e}`);
    return;
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    flash("error", `Workflowy ${res.status}: ${(body || res.statusText).slice(0, 120)}`);
    return;
  }

  flash("success", `Sent: ${title}`);
}

browser.action.onClicked.addListener(sendToInbox);
