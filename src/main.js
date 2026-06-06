import { briefToMarkdown, emptyBrief, fieldMeta, scoreBrief, templates } from "./brief.js";

const storageKey = "briefly:brief:v1";
const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
let brief = saved || emptyBrief();
let activeTab = "edit";

const app = document.querySelector("#app");

function escapeHtml(value = "") {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function render() {
  const score = scoreBrief(brief);
  const markdown = briefToMarkdown(brief);

  app.innerHTML = `
    <header class="topbar">
      <a class="brand" href="#" aria-label="Briefly ホーム"><span class="brand-mark">B</span><span>Briefly</span></a>
      <div class="top-actions">
        <span class="save-state"><i></i> この端末に自動保存</span>
        <button class="button ghost" data-action="reset">クリア</button>
        <button class="button dark" data-action="copy">Markdownをコピー</button>
      </div>
    </header>

    <main>
      <section class="intro">
        <div>
          <p class="eyebrow">AI BRIEF BUILDER</p>
          <h1>考えを整えれば、<br><em>AIはもっと動ける。</em></h1>
          <p class="lead">曖昧な依頼を、目的・前提・制約が揃った実行可能なブリーフへ。入力は外部に送信されません。</p>
        </div>
        <div class="score-card">
          <div class="score-ring" style="--score:${score * 3.6}deg"><strong>${score}</strong><span>%</span></div>
          <div><b>${score >= 75 ? "実行準備OK" : score >= 40 ? "あと少し" : "まずは目的から"}</b><small>${fieldMeta.filter(([key]) => brief[key].trim()).length + (brief.title.trim() ? 1 : 0)} / 8 項目を入力済み</small></div>
        </div>
      </section>

      <section class="templates">
        <span>テンプレートから開始</span>
        <button data-template="writing">告知文</button>
        <button data-template="research">リサーチ</button>
        <button data-template="build">実装依頼</button>
      </section>

      <nav class="tabs" aria-label="表示切り替え">
        <button class="${activeTab === "edit" ? "active" : ""}" data-tab="edit">ブリーフを作る</button>
        <button class="${activeTab === "preview" ? "active" : ""}" data-tab="preview">AI向けプレビュー</button>
      </nav>

      ${activeTab === "edit" ? `
        <section class="editor">
          <label class="title-field">
            <span>ブリーフ名</span>
            <input name="title" value="${escapeHtml(brief.title)}" placeholder="何を依頼しますか？" autocomplete="off">
          </label>
          <div class="field-grid">
            ${fieldMeta.map(([key, label, question, placeholder], index) => `
              <label class="field-card ${brief[key].trim() ? "filled" : ""}">
                <span class="number">${String(index + 1).padStart(2, "0")}</span>
                <span class="field-copy"><b>${label}</b><small>${question}</small></span>
                <textarea name="${key}" placeholder="${placeholder}" rows="4">${escapeHtml(brief[key])}</textarea>
              </label>
            `).join("")}
          </div>
        </section>
      ` : `
        <section class="preview">
          <div class="preview-head"><span>READY TO PASTE</span><button class="button dark" data-action="copy">コピーする</button></div>
          <pre>${escapeHtml(markdown)}</pre>
        </section>
      `}

      <section class="bottom-bar">
        <div><b>データはブラウザ内だけに保存</b><span>アカウント登録も、外部APIも不要です。</span></div>
        <button class="button ghost" data-action="export">JSONを書き出す</button>
      </section>
    </main>
    <div class="toast" role="status" aria-live="polite"></div>
  `;
}

function persist() {
  localStorage.setItem(storageKey, JSON.stringify(brief));
}

function toast(message) {
  const element = document.querySelector(".toast");
  element.textContent = message;
  element.classList.add("show");
  setTimeout(() => element.classList.remove("show"), 1800);
}

app.addEventListener("input", (event) => {
  if (!event.target.name) return;
  brief[event.target.name] = event.target.value;
  persist();
  const position = event.target.selectionStart;
  render();
  const replacement = document.querySelector(`[name="${event.target.name}"]`);
  replacement.focus();
  replacement.setSelectionRange(position, position);
});

app.addEventListener("click", async (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.tab) {
    activeTab = button.dataset.tab;
    render();
  }
  if (button.dataset.template) {
    brief = { ...templates[button.dataset.template] };
    persist();
    render();
    toast("テンプレートを反映しました");
  }
  if (button.dataset.action === "reset") {
    brief = emptyBrief();
    persist();
    render();
    toast("新しいブリーフを開始しました");
  }
  if (button.dataset.action === "copy") {
    await navigator.clipboard.writeText(briefToMarkdown(brief));
    toast("Markdownをコピーしました");
  }
  if (button.dataset.action === "export") {
    const blob = new Blob([JSON.stringify(brief, null, 2)], { type: "application/json" });
    const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "briefly-brief.json" });
    link.click();
    URL.revokeObjectURL(link.href);
    toast("JSONを書き出しました");
  }
});

render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js"));
}
