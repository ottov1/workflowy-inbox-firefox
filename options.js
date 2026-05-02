const input = document.getElementById("apiKey");
const status = document.getElementById("status");

async function load() {
  const { apiKey } = await browser.storage.local.get("apiKey");
  if (apiKey) input.value = apiKey;
}

async function save() {
  const apiKey = input.value.trim();
  await browser.storage.local.set({ apiKey });
  status.textContent = apiKey ? "Saved." : "Cleared.";
  status.className = "status ok";
  setTimeout(() => { status.textContent = ""; }, 2000);
}

document.getElementById("save").addEventListener("click", save);
input.addEventListener("keydown", (e) => { if (e.key === "Enter") save(); });
load();
