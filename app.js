(() => {
  const STORAGE_KEY = "it-case-notes-preferences-v1";
  const LEGACY_STORAGE_KEY = "it-case-notes-v1";
  const WORKSPACE_KEY = "it-case-notes-workspace-v2";
  const DRAFTS_KEY = "it-case-notes-drafts-v1";
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbztFNsgy97o330lkOpT9zEpGuk2brnA5d29lHa9J4d9lCl2HM-A9i1BahruAqiv8VEAVA/exec";
  const cloudState = { status: "Đang kết nối", syncing: false };
  const categoryColors = ["#287fd6", "#e89927", "#eb5d3f", "#7156c7", "#21a36d", "#3c526c", "#d34a8b", "#5c8c2f"];
  const DEFAULT_TOPIC_COLOR = "#f5f3ff";

  const iconPaths = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 5.5V21.5A2.5 2.5 0 0 1 6.5 19H20M8 7h8M8 11h8"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    star: '<path d="m12 3 2.78 5.63 6.22.9-4.5 4.39 1.06 6.2L12 17.2l-5.56 2.92 1.06-6.2L3 9.53l6.22-.9L12 3Z"/>',
    folder: '<path d="M3 6.5h6l1.5 2H21v9.8a1.7 1.7 0 0 1-1.7 1.7H4.7A1.7 1.7 0 0 1 3 18.3V6.5Z"/>',
    settings: '<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.6 2.6l-.1-.1a1.8 1.8 0 0 0-3.1 1.3v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3.1-1.3l-.1.1a1.8 1.8 0 1 1-2.6-2.6l.1-.1a1.8 1.8 0 0 0-1.3-3.1H3a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 1.3-3.1l-.1-.1A1.8 1.8 0 1 1 7 2.5l.1.1a1.8 1.8 0 0 0 3.1-1.3V1.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3.1 1.3l.1-.1a1.8 1.8 0 1 1 2.6 2.6l-.1.1a1.8 1.8 0 0 0 1.3 3.1h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-1.3 3.1Z"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="m4 16.5-.7 4.2 4.2-.7L19 8.5 15.5 5 4 16.5Z"/><path d="m13.8 6.7 3.5 3.5"/>',
    copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
    upload: '<path d="M12 16V5M7 9l5-5 5 5M4 20h16"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.01"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h.01"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.1 1.9c-1 .8-1.7 1.2-1.7 2.6M12 17h.01"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 17 4.5-4.5 3 3 2-2 4.5 4.5"/>',
    command: '<path d="m7 8 4 4-4 4M13 16h5"/>',
    archive: '<path d="M4 7h16v13H4zM3 4h18v3H3zM10 11h4"/>',
    palette: '<path d="M12 4a8 8 0 1 0 0 16h1.5a1.5 1.5 0 0 0 0-3H12a1.5 1.5 0 0 1 0-3h2a6 6 0 0 0 0-10h-2Z"/><circle cx="7.5" cy="9" r=".7"/><circle cx="10" cy="6.8" r=".7"/><circle cx="14" cy="7" r=".7"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.8-4L3 10M3 5v5h5M4 13a8 8 0 0 0 14.8 4L21 14m0 5v-5h-5"/>',
    printer: '<path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14h12v7H6zM17 12h.01"/>',
    windows: '<path d="m3 5 8-1v8H3V5ZM13 3.8l8-1.1V12h-8V3.8ZM3 14h8v8l-8-1.1V14ZM13 14h8v9.3l-8-1.1V14Z"/>'
  };

  const icon = (name, size = 18) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.info}</svg>`;
  const esc = (value = "") => String(value).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
  const safeTopicColor = (value) => /^#[0-9a-f]{6}$/i.test(String(value || "")) ? String(value) : DEFAULT_TOPIC_COLOR;
  const richFontSizes = { 1: "12px", 2: "14px", 3: "16px", 4: "18px", 5: "21px", 6: "24px", 7: "28px" };
  const richFontFamilies = ["Be Vietnam Pro", "Arial", "Tahoma", "Verdana", "Georgia", "Courier New"];
  const richAllowedTags = new Set(["A", "B", "BR", "DIV", "EM", "FONT", "I", "LI", "MARK", "OL", "P", "SPAN", "STRONG", "U", "UL"]);
  const richDangerousTags = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "SVG", "MATH", "LINK", "META"]);
  const richStyleProperties = ["background-color", "color", "font-family", "font-size", "font-style", "font-weight", "text-decoration"];
  function sanitizeRichStyle(styleText = "") {
    const source = document.createElement("span");
    source.setAttribute("style", styleText);
    const values = richStyleProperties.map(property => {
      const value = source.style.getPropertyValue(property).trim();
      return value && !/url\s*\(|expression\s*\(|javascript\s*:/i.test(value) ? `${property}:${value}` : "";
    }).filter(Boolean);
    return values.join(";");
  }
  function sanitizeRichHtml(value = "") {
    if (!value) return "";
    const wrapper = document.createElement("div");
    wrapper.innerHTML = String(value);
    [...wrapper.querySelectorAll("*")].reverse().forEach(node => {
      if (richDangerousTags.has(node.tagName)) { node.remove(); return; }
      if (!richAllowedTags.has(node.tagName)) {
        node.replaceWith(...node.childNodes);
        return;
      }
      if (node.tagName === "FONT") {
        const replacement = document.createElement("span");
        if (node.getAttribute("face")) replacement.style.fontFamily = node.getAttribute("face");
        const size = richFontSizes[node.getAttribute("size")];
        if (size) replacement.style.fontSize = size;
        replacement.innerHTML = node.innerHTML;
        node.replaceWith(replacement);
        return;
      }
      [...node.attributes].forEach(attribute => {
        if (attribute.name === "style") return;
        if (node.tagName === "A" && ["href", "target", "rel"].includes(attribute.name)) return;
        node.removeAttribute(attribute.name);
      });
      if (node.tagName === "A") {
        const href = node.getAttribute("href") || "";
        if (!/^https?:\/\//i.test(href)) node.removeAttribute("href");
        else { node.setAttribute("target", "_blank"); node.setAttribute("rel", "noopener noreferrer"); }
      }
      if (node.hasAttribute("style")) {
        const cleanStyle = sanitizeRichStyle(node.getAttribute("style"));
        if (cleanStyle) node.setAttribute("style", cleanStyle); else node.removeAttribute("style");
      }
    });
    return wrapper.innerHTML;
  }
  function hasRichMarkup(value = "") { return /<\/?(a|b|br|div|em|font|i|li|mark|ol|p|span|strong|u|ul)(\s|>)/i.test(String(value)); }
  function hasRichFormatting(value = "") {
    if (!hasRichMarkup(value)) return false;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = String(value);
    return Boolean(wrapper.querySelector("a,b,strong,i,em,mark,font,ol,ul,[style]"));
  }
  function richHtml(value = "") { return hasRichMarkup(value) ? sanitizeRichHtml(value) : esc(value).replace(/\r?\n/g, "<br>"); }
  function richTextToPlain(value = "") {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = richHtml(value);
    wrapper.querySelectorAll("br").forEach(node => node.replaceWith(document.createTextNode("\n")));
    wrapper.querySelectorAll("div,p,li").forEach(node => { node.insertBefore(document.createTextNode("\n"), node.firstChild); node.appendChild(document.createTextNode("\n")); });
    return (wrapper.textContent || "").replace(/\u00a0/g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }
  function richStepHtml(value = "") {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = richHtml(value);
    const blockNodes = [...wrapper.children].filter(node => /^(DIV|P|LI)$/i.test(node.tagName));
    if (blockNodes.length) return blockNodes.map(node => sanitizeRichHtml(node.innerHTML)).filter(part => richTextToPlain(part)).map(part => part.trim());
    return wrapper.innerHTML.split(/<br\s*\/?>(?:\s*)/i).map(part => sanitizeRichHtml(part)).filter(part => richTextToPlain(part)).map(part => part.trim());
  }
  function richDisplay(value = "") { return `<div class="rich-text">${richHtml(value)}</div>`; }
  function richEditor(id, label, value = "", placeholder = "") {
    const fonts = richFontFamilies.map(font => `<option value="${esc(font)}">${esc(font)}</option>`).join("");
    const sizes = Object.entries(richFontSizes).map(([key, size]) => `<option value="${key}">${size}</option>`).join("");
    return `<div class="rich-field"><label>${label}</label><div class="rich-toolbar" data-toolbar-for="${id}" role="toolbar" aria-label="Định dạng ${esc(label)}"><button type="button" class="rich-tool" data-rich-command="bold" data-rich-editor="${id}" title="Đậm"><strong>B</strong></button><button type="button" class="rich-tool" data-rich-command="removeFormat" data-rich-editor="${id}" title="Chữ thường">Aa</button><button type="button" class="rich-tool" data-rich-command="italic" data-rich-editor="${id}" title="Nghiêng"><em>I</em></button><button type="button" class="rich-tool highlight-tool" aria-pressed="false" data-rich-command="hiliteColor" data-rich-value="#fff3a3" data-rich-editor="${id}" title="Highlight">A</button><select class="rich-select" data-rich-command="fontName" data-rich-editor="${id}" aria-label="Font chữ"><option value="">Font chữ</option>${fonts}</select><select class="rich-select" data-rich-command="fontSize" data-rich-editor="${id}" aria-label="Cỡ chữ"><option value="">Cỡ chữ</option>${sizes}</select></div><div id="${id}" class="rich-editor ${id === "resolution" ? "tall" : ""}" contenteditable="true" data-rich-editor="${id}" data-placeholder="${esc(placeholder)}" role="textbox" aria-multiline="true">${richHtml(value)}</div></div>`;
  }
  const topicColorChoices = [{value:"#f5f3ff",label:"Tím"},{value:"#e8f1ff",label:"Xanh dương"},{value:"#e7f8ef",label:"Xanh lá"},{value:"#fff6d8",label:"Vàng"},{value:"#fff0df",label:"Cam"},{value:"#ffe8ec",label:"Đỏ"},{value:"#ffeafa",label:"Hồng"},{value:"#eef1f5",label:"Xám"}];
  function decorateRichEditors() {
    const editorFields = state.view === "form" ? {symptoms:"Triệu chứng", cause:"Nguyên nhân", resolution:"Các bước xử lý", result:"Kết quả / Ghi chú"} : state.view === "note-form" ? {"note-content":"Nội dung ghi chú", "note-result":"Kết quả và ghi chú"} : {};
    for (const [id, label] of Object.entries(editorFields)) {
      const textarea = document.getElementById(id);
      if (!textarea) continue;
      const field = textarea.closest(".field");
      field.innerHTML = richEditor(id, label, textarea.value, textarea.getAttribute("placeholder") || "");
    }
  }
  function decorateNoteTags() {
    if (state.view !== "note-form" || document.getElementById("note-tag-editor")) return;
    const nameField = document.getElementById("note-name")?.closest(".field");
    if (!nameField) return;
    const item = getNote(state.noteEditingId);
    nameField.insertAdjacentHTML("afterend", `<div class="field full"><label for="note-tag-input">Tag / Từ khóa</label>${tagsEditor(item?.tags || [], "note-tag-editor", "note-tag-input")}<p class="field-help">Nhấn Enter sau mỗi tag để tìm kiếm nhanh hơn.</p></div>`);
  }
  function decorateTopicColorPicker() {
    const input = document.getElementById("topic-color");
    if (!input || input.type === "hidden") return;
    const selected = safeTopicColor(input.value);
    const wrapper = input.closest(".topic-color-control");
    if (!wrapper) return;
    wrapper.innerHTML = `<div class="topic-swatches" role="radiogroup" aria-label="Màu chủ đề">${topicColorChoices.map(choice => `<button type="button" class="topic-swatch ${choice.value.toLowerCase() === selected.toLowerCase() ? "active" : ""}" style="--swatch-color:${choice.value}" data-topic-color="${choice.value}" aria-label="${choice.label}" aria-pressed="${choice.value.toLowerCase() === selected.toLowerCase()}"><span></span>${choice.label}</button>`).join("")}</div><input id="topic-color" type="hidden" value="${selected}" />`;
  }
  function decorateCloudinaryButtons() {
    document.querySelectorAll(".cloudinary-button").forEach(node => { node.dataset.action = "open-cloudinary"; node.setAttribute("role", "button"); node.removeAttribute("target"); node.setAttribute("href", "#"); });
  }
  function decorateFormRelatedEditor() {
    if (!["form", "note-form"].includes(state.view) || document.getElementById("form-related-panel")) return;
    const form = document.querySelector("#case-form, #note-form");
    if (!form) return;
    const current = state.view === "form" ? getCase(state.editingId) : getNote(state.noteEditingId);
    const item = current || {id:"", linkedIds:[]};
    form.querySelector(".form-footer")?.insertAdjacentHTML("beforebegin", relatedMarkup(item, true));
  }
  function readRelatedSelection() { return [...document.querySelectorAll("#form-related-panel [data-link-id]:checked")].map(node => node.dataset.linkId); }
  function applyRelatedLinks(item, requestedIds = []) {
    const all = [...state.cases, ...state.notes].filter(entry => !entry.deleted && entry.kind !== "message");
    const available = new Set(all.filter(entry => entry.id !== item.id).map(entry => entry.id));
    const nextIds = [...new Set(requestedIds)].filter(id => available.has(id));
    const changed = [];
    const currentIds = [...new Set(item.linkedIds || [])];
    if (JSON.stringify(currentIds) !== JSON.stringify(nextIds)) { item.linkedIds = nextIds; changed.push(item); }
    for (const entry of all) {
      if (entry.id === item.id) continue;
      const shouldLink = nextIds.includes(entry.id);
      const hasLink = (entry.linkedIds || []).includes(item.id);
      if (shouldLink && !hasLink) { entry.linkedIds = [...(entry.linkedIds || []), item.id]; changed.push(entry); }
      if (!shouldLink && hasLink) { entry.linkedIds = (entry.linkedIds || []).filter(id => id !== item.id); changed.push(entry); }
    }
    const now = new Date().toISOString();
    changed.forEach(entry => { entry.updatedAt = now; });
    return changed;
  }
  function syncRelatedChanges(changes = []) { changes.forEach(item => syncItem(state.cases.includes(item) ? "upsertCase" : "upsertNote", item)); }
  const uid = () => `case-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const formatDate = (value) => new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(value));
  const formatDateTime = (value) => new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
  const tagClass = (tag) => /máy|windows|hp|usb/i.test(tag) ? "green" : /driver|mạng|sharepoint|duplex/i.test(tag) ? "purple" : /microsoft|outlook|smtp/i.test(tag) ? "red" : "";
  function readStoredValue(key, fallback = null) {
    try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; } catch { return fallback; }
  }
  const getStored = () => readStoredValue(STORAGE_KEY);
  const stored = getStored() || {};
  const legacyWorkspace = readStoredValue(LEGACY_STORAGE_KEY, {});
  const cachedWorkspace = readStoredValue(WORKSPACE_KEY, legacyWorkspace);
  const cachedItems = (key) => Array.isArray(cachedWorkspace[key]) ? cachedWorkspace[key].filter(item => item && typeof item.id === "string") : [];
  const state = {
    cases: cachedItems("cases"), notes: cachedItems("notes"), categories: Array.isArray(cachedWorkspace.categories) && cachedWorkspace.categories.length ? cachedWorkspace.categories : ["Khác"],
    view: "cases", selectedId: null, editingId: null, search: "", category: "Tất cả", status: "Tất cả", time: "Mới nhất",
    noteSelectedId: null, noteEditingId: null, noteSearch: "", noteCategory: "Tất cả", messageEditor: null, messagePopupId: null,
    theme: stored?.theme || "light", pageSize: stored?.pageSize || "20", pendingAttachments: [], pendingAttachmentsReady: false, lightbox: null, cloudinaryOpen: false,
    categoryIcons: cachedWorkspace.categoryIcons || {}, customTemplates: cachedWorkspace.customTemplates ?? null, sortOrders: stored?.sortOrders || {}, purgedIds: new Set(cachedWorkspace.purgedIds || []), formDraft: null, editor: null, richSelection: null,
    messageSearch: "", messageGroupFilter: "", messageLayout: stored?.messageLayout || "cards", messageCopyId: null, messageVariables: {},
    listDensity: stored?.listDensity || "comfortable", moreOpen: false, filtersOpen: false, quickCapture: null, activeDraftId: null
  };
  state.selectedId = state.cases.find(item => !item.deleted)?.id || null;
  state.noteSelectedId = state.notes.find(item => !item.deleted)?.id || null;
  let storageWarningShown = false;
  const storageFailures = new Set();
  function writeStoredValue(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      storageFailures.delete(key);
      cloudState.storageError = storageFailures.size > 0;
      return true;
    } catch (error) {
      storageFailures.add(key);
      cloudState.storageError = true;
      cloudState.status = "Chưa lưu được trên máy";
      if (!storageWarningShown) {
        storageWarningShown = true;
        queueMicrotask(() => toast("Bộ nhớ trình duyệt không khả dụng hoặc đã đầy. Hãy xuất bản sao trước khi đóng trang.", "error"));
      }
      console.error("Không thể lưu dữ liệu trình duyệt", error);
      return false;
    }
  }
  function mergePersistedWorkspace() {
    const incoming = readStoredValue(WORKSPACE_KEY, {});
    for (const [key, receipt] of Object.entries(incoming.syncReceipts || {})) {
      const current = syncReceipts.get(key);
      if (!current || receipt.queuedAt > current.queuedAt) syncReceipts.set(key, receipt);
    }
    const acknowledged = (key, payload) => {
      const receipt = syncReceipts.get(key);
      return receipt && (receipt.queueId === payload.queueId || receipt.queuedAt > (payload.queuedAt || 0));
    };
    for (const [key, payload] of Array.isArray(incoming.pendingSync) ? incoming.pendingSync : []) {
      if (!payload?.action || acknowledged(key, payload)) continue;
      const current = pendingSync.get(key);
      if (!current || (payload.queuedAt || 0) > (current.queuedAt || 0)) pendingSync.set(key, payload);
    }
    for (const [key, payload] of pendingSync) if (acknowledged(key, payload)) pendingSync.delete(key);
    for (const id of incoming.purgedIds || []) state.purgedIds.add(id);
    const mergeItems = (local, remote) => {
      const items = new Map(local.map(item => [item.id, item]));
      for (const item of Array.isArray(remote) ? remote : []) {
        const current = items.get(item.id);
        if (!current || new Date(item.updatedAt || 0).getTime() > new Date(current.updatedAt || 0).getTime()) items.set(item.id, item);
      }
      return [...items.values()].filter(item => !state.purgedIds.has(item.id));
    };
    state.cases = mergeItems(state.cases, incoming.cases);
    state.notes = mergeItems(state.notes, incoming.notes);
  }
  function save(options = {}) {
    if (!options.replace) mergePersistedWorkspace();
    writeStoredValue(STORAGE_KEY, { theme: state.theme, pageSize: state.pageSize, sortOrders: state.sortOrders, messageLayout: state.messageLayout, listDensity: state.listDensity });
    const workspaceSaved = writeStoredValue(WORKSPACE_KEY, {
      version: 2, cases: state.cases, notes: state.notes, categories: state.categories,
      categoryIcons: state.categoryIcons, customTemplates: state.customTemplates,
      purgedIds: [...state.purgedIds], pendingSync: [...pendingSync.entries()], syncReceipts:Object.fromEntries(syncReceipts), updatedAt: new Date().toISOString()
    });
    cloudState.storageError = storageFailures.size > 0;
    if (workspaceSaved) {
      try { localStorage.removeItem(LEGACY_STORAGE_KEY); } catch {}
    }
    return workspaceSaved;
  }
  async function cloudRequest(payload) {
    if (!APPS_SCRIPT_URL) return null;
    const {queueId, queuedAt, ...requestPayload} = payload;
    payload = requestPayload;
    // Keep extended fields in a versioned envelope supported by the existing Sheet schema.
    if (payload.item) {
      const item = payload.item;
      const metadata = {type:"itcn-metadata", version:1, kind:item.kind || (item.status || item.resolution ? "case" : "note"), verifiedAt:item.verifiedAt || null, linkedIds:item.linkedIds || [], referenceUrl:item.referenceUrl || "", color:safeTopicColor(item.color), tags:item.tags || [], configuration:item.configuration || null, stepProgress:item.stepProgress || {}, workLog:item.workLog || [], revisions:item.revisions || [], messageGroup:item.messageGroup || "", pinned:Boolean(item.pinned)};
      payload = {...payload, item:{...item, attachments:[...(item.attachments || []).filter(file => file.type !== "itcn-metadata"), metadata]}};
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    let response;
    try {
      response = await fetch(APPS_SCRIPT_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload), signal:controller.signal });
    } finally { clearTimeout(timeout); }
    if (!response.ok) throw new Error(`Apps Script trả về HTTP ${response.status}`);
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Apps Script không xử lý được yêu cầu");
    return result;
  }
  const pendingSync = new Map((Array.isArray(cachedWorkspace.pendingSync) ? cachedWorkspace.pendingSync : []).filter(entry => Array.isArray(entry) && entry[1]?.action).map(([key, payload]) => [key, {...payload, queueId:payload.queueId || uid(), queuedAt:payload.queuedAt || Date.now()}]));
  const syncReceipts = new Map(Object.entries(cachedWorkspace.syncReceipts || {}));
  const hasLegacyData = [legacyWorkspace.cases, legacyWorkspace.notes, legacyWorkspace.categories].some(Array.isArray);
  if (cachedWorkspace === legacyWorkspace && hasLegacyData) {
    for (const item of state.cases) pendingSync.set(`upsertCase:${item.id}`, {action:"upsertCase", item:JSON.parse(JSON.stringify(item)), queueId:uid(), queuedAt:Date.now()});
    for (const item of state.notes) pendingSync.set(`upsertNote:${item.id}`, {action:"upsertNote", item:JSON.parse(JSON.stringify(item)), queueId:uid(), queuedAt:Date.now()});
    for (const name of state.categories) pendingSync.set(`upsertCategory:${name}`, {action:"upsertCategory", name, queueId:uid(), queuedAt:Date.now()});
  }
  const syncQueues = new Map();
  let retryTimer = null;
  let retryDelay = 5000;
  function updateSync(status) {
    if (cloudState.storageError) status = "Chưa lưu được trên máy";
    cloudState.status = status;
    if (status === "Đã đồng bộ" || status === "Đã tải từ Google Sheet") cloudState.lastSync = new Date();
    document.querySelectorAll(".sync-label").forEach(node => { node.textContent = `${status}${cloudState.lastSync ? ` · ${cloudState.lastSync.toLocaleTimeString("vi-VN")}` : ""}`; });
    document.querySelectorAll(".sync-status").forEach(node => { node.dataset.state = getSyncState(); });
    document.querySelectorAll("[data-item-sync-id], [data-item-sync]").forEach(node => {
      const item = [...state.cases, ...state.notes].find(entry => entry.id === (node.dataset.itemSyncId || node.dataset.itemSync));
      if (item) node.textContent = getItemSyncStatus(item);
    });
  }
  function getSyncState() {
    if (cloudState.storageError) return "error";
    if (navigator.onLine === false || cloudState.status.includes("Ngoại tuyến")) return "offline";
    if (pendingSync.size || cloudState.status.includes("Đang") || cloudState.status.includes("chờ")) return "pending";
    return "synced";
  }
  function getItemSyncStatus(item) {
    if (cloudState.storageError) return "Chưa lưu được trên máy";
    const queued = [...pendingSync.values()].some(payload => payload.item?.id === item?.id);
    return queued ? "Đã lưu trên máy · Chờ đồng bộ" : "Đã lưu trên máy · Đã đồng bộ";
  }
  function scheduleSyncRetry() {
    if (retryTimer || !pendingSync.size || navigator.onLine === false) return;
    retryTimer = setTimeout(() => { retryTimer = null; flushPendingSync(); }, retryDelay);
    retryDelay = Math.min(retryDelay * 2, 60000);
  }
  function sendPendingItem(key) {
    if (syncQueues.has(key)) return syncQueues.get(key);
    const payload = pendingSync.get(key);
    if (!payload) return Promise.resolve(true);
    const request = Promise.resolve().then(async () => {
      try {
        if (navigator.onLine === false) throw new Error("Thiết bị đang ngoại tuyến");
        const send = async () => {
          mergePersistedWorkspace();
          const receipt = syncReceipts.get(key);
          const latest = pendingSync.get(key);
          if (!latest) return false;
          if (receipt && (receipt.queueId === payload.queueId || receipt.queuedAt > (payload.queuedAt || 0))) return false;
          if (latest && latest.queueId !== payload.queueId && (latest.queuedAt || 0) > (payload.queuedAt || 0)) return false;
          await cloudRequest(payload);
          return true;
        };
        const sent = navigator.locks ? await navigator.locks.request(`itcn-sync:${key}`, send) : await send();
        if (sent) syncReceipts.set(key, {queueId:payload.queueId, queuedAt:payload.queuedAt || 0});
        if (pendingSync.get(key)?.queueId === payload.queueId) pendingSync.delete(key);
        retryDelay = 5000;
        save();
        updateSync(cloudState.storageError ? "Chưa lưu được trên máy" : pendingSync.size ? "Còn thay đổi chờ đồng bộ" : "Đã đồng bộ");
        return true;
      } catch (error) {
        updateSync(cloudState.storageError ? "Chưa lưu được trên máy" : "Đã lưu trên máy · Chờ đồng bộ");
        console.warn("Đồng bộ sẽ được thử lại", error.message);
        scheduleSyncRetry();
        return false;
      } finally {
        syncQueues.delete(key);
      }
    });
    syncQueues.set(key, request);
    return request.then(succeeded => {
      if (succeeded && pendingSync.has(key)) return sendPendingItem(key);
      return succeeded;
    });
  }
  function flushPendingSync() {
    return Promise.all([...pendingSync.keys()].map(sendPendingItem));
  }
  function syncItem(action, item) {
    if (!item) return Promise.resolve(false);
    const payload = action === "upsertCategory" ? { action, name: item.name } : { action, item: JSON.parse(JSON.stringify(item)) };
    payload.queueId = uid();
    payload.queuedAt = Date.now();
    const key = `${action}:${item.id || item.name}`;
    pendingSync.set(key, payload);
    save();
    updateSync(cloudState.storageError ? "Chưa lưu được trên máy" : "Đã lưu trên máy · Đang đồng bộ");
    return sendPendingItem(key);
  }
  async function syncAllToCloud() {
    cloudState.syncing = true;
    cloudState.status = "Đang đồng bộ";
    try {
      for (const name of state.categories) syncItem("upsertCategory", {name});
      for (const item of state.cases) syncItem("upsertCase", item);
      for (const item of state.notes) syncItem("upsertNote", item);
      if (state.customTemplates !== null || Object.keys(state.categoryIcons).length) saveConfiguration();
      await flushPendingSync();
      if (pendingSync.size) throw new Error("Dữ liệu đã lưu trên máy và đang chờ đồng bộ");
      updateSync("Đã đồng bộ");
    } finally {
      cloudState.syncing = false;
    }
  }
  async function hydrateFromCloud() {
    if (!APPS_SCRIPT_URL) return;
    try {
      const result = await cloudRequest({ action: "bootstrap" });
      const remote = result?.data || {};
      const mergeRemoteItems = (remoteItems, localItems, action) => {
        const remoteEntries = (Array.isArray(remoteItems) ? remoteItems : []).map(decodeExtendedItem);
        for (const item of remoteEntries) if (item.kind === "purged") state.purgedIds.add(item.id);
        const merged = new Map(remoteEntries.map(item => [item.id, item]));
        for (const item of localItems) {
          const remoteItem = merged.get(item.id);
          if (pendingSync.has(`${action}:${item.id}`) || !remoteItem || new Date(item.updatedAt || 0).getTime() > new Date(remoteItem.updatedAt || 0).getTime()) merged.set(item.id, item);
        }
        for (const payload of pendingSync.values()) if (payload.action === action && payload.item) merged.set(payload.item.id, payload.item);
        return [...merged.values()].filter(item => item.kind !== "purged" && !state.purgedIds.has(item.id));
      };
      {
        state.cases = mergeRemoteItems(remote.cases, state.cases, "upsertCase");
        state.notes = mergeRemoteItems(remote.notes, state.notes, "upsertNote");
        const configuration = state.notes.find(item => item.id === "itcn-settings-v1")?.configuration;
        if (configuration) { state.categoryIcons = configuration.categoryIcons || {}; state.customTemplates = configuration.templates ?? null; }
        state.notes = state.notes.filter(item => item.id !== "itcn-settings-v1");
        state.categories = [...new Set([...(configuration?.categories || remote.categories || []), ...state.categories, ...[...pendingSync.values()].filter(payload => payload.action === "upsertCategory").map(payload => payload.name)])];
        if (!state.cases.some(item => item.id === state.selectedId && !item.deleted)) state.selectedId = state.cases.find(item => !item.deleted)?.id || null;
        if (!state.notes.some(item => item.id === state.noteSelectedId && !item.deleted)) state.noteSelectedId = state.notes.find(item => !item.deleted)?.id || null;
        captureFormDraft();
        save();
        render();
        updateSync(cloudState.storageError ? "Chưa lưu được trên máy" : pendingSync.size ? "Đã lưu trên máy · Chờ đồng bộ" : "Đã tải từ Google Sheet");
        await flushPendingSync();
      }
    } catch (error) {
      updateSync(cloudState.storageError ? "Chưa lưu được trên máy" : "Ngoại tuyến · Dữ liệu trên thiết bị");
      console.warn("Chưa tải được Google Sheet", error.message);
      scheduleSyncRetry();
    }
  }
  const activeCases = () => state.cases.filter((item) => !item.deleted);
  const activeNotes = () => state.notes.filter((item) => !item.deleted && item.kind !== "message" && (state.knowledgeMode ? item.kind === "knowledge" : item.kind !== "knowledge"));
  const favoriteCases = () => activeCases().filter((item) => item.favorite);
  const favoriteNotes = () => state.notes.filter((item) => !item.deleted && item.favorite);
  const favoriteCount = () => favoriteCases().length + favoriteNotes().length;
  const getCase = (id = state.selectedId) => state.cases.find((item) => item.id === id) || null;
  const getNote = (id = state.noteSelectedId) => state.notes.find((item) => item.id === id) || null;
  const matches = (item, search = state.search) => {
    if (item.deleted) return false;
    const haystack = [item.title, item.category, item.status, item.device, item.os, richTextToPlain(item.symptoms), richTextToPlain(item.cause), richTextToPlain(item.resolution), item.commands, richTextToPlain(item.content), item.noteName, richTextToPlain(item.result), ...(item.tags || [])].join(" ");
    return !search.trim() || normalizeSearch(haystack).includes(normalizeSearch(search.trim()));
  };
  const filteredCases = () => {
    let items = activeCases().filter((item) => matches(item));
    if (state.category !== "Tất cả") items = items.filter((item) => item.category === state.category);
    if (state.status !== "Tất cả") items = items.filter((item) => item.status === state.status);
    if (state.time === "Cũ nhất") items.sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt));
    else if (state.time === "Tên A-Z") items.sort((a, b) => a.title.localeCompare(b.title, "vi"));
    else items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    return sortItems(items, "cases");
  };
  const filteredNotes = () => {
    let items = activeNotes().filter((item) => {
      const haystack = [item.title, item.category, item.noteName, richTextToPlain(item.content), item.commands, richTextToPlain(item.result), ...(item.tags || [])].join(" ");
      return !state.noteSearch.trim() || normalizeSearch(haystack).includes(normalizeSearch(state.noteSearch.trim()));
    });
    if (state.noteCategory !== "Tất cả") items = items.filter((item) => item.category === state.noteCategory);
    return sortItems(items, state.knowledgeMode ? "knowledge" : "notes");
  };
  const toast = (message, type = "success") => {
    const node = document.createElement("div"); node.className = `toast ${type === "error" ? "error" : ""}`; node.innerHTML = `${icon(type === "error" ? "alert" : "check", 16)}<span>${esc(message)}</span>`;
    document.querySelector("#toast-region").append(node); setTimeout(() => node.remove(), 3200);
  };

  function navButton(view, label, iconName, count = "") {
    return `<button class="nav-button ${state.view === view ? "active" : ""}" data-view="${view}">${icon(iconName, 17)}<span>${label}</span>${count ? `<span class="count">${count}</span>` : ""}</button>`;
  }

  function renderSidebar() {
    const deletedCount = state.cases.filter((item) => item.deleted).length + state.notes.filter((item) => item.deleted).length;
    return `<aside class="sidebar">
      <div class="brand"><span class="brand-mark">${icon("book", 21)}</span><div><strong>IT Case Notes</strong><small>Sổ tay xử lý sự cố IT</small></div></div>
      <nav class="nav ${state.moreOpen ? "more-open" : ""}" aria-label="Điều hướng chính">
        ${navButton("cases", "Tất cả case", "grid", activeCases().length)}
        ${navButton("notes", "Ghi chú", "book", state.notes.filter(item => !item.deleted && item.kind !== "knowledge" && item.kind !== "message").length)}
        ${navButton("messages", "Lời nhắn", "book", state.notes.filter(item => !item.deleted && item.kind === "message").length)}
        <div class="secondary-nav">
        ${navButton("knowledge", "Kiến thức", "book", state.notes.filter(item => !item.deleted && item.kind === "knowledge").length)}
        ${navButton("favorites", "Yêu thích", "star", favoriteCount())}
        ${navButton("categories", "Thiết lập", "folder", state.categories.length)}
        ${navButton("settings", "Cài đặt & Sao lưu", "settings", deletedCount ? `${deletedCount} đã xóa` : "")}
        </div>
        <button type="button" class="nav-button mobile-search" data-ui-action="open-search">${icon("search",17)}<span>Tìm kiếm</span></button>
        <button type="button" class="nav-button mobile-more" data-ui-action="more" aria-expanded="${Boolean(state.moreOpen)}" aria-label="Thêm mục điều hướng">${icon("more",17)}<span>Thêm</span></button>
      </nav>
      <div class="sidebar-footer">Lưu cục bộ + Google Sheet<br />${cloudState.status} · ${activeCases().length} case đang hoạt động</div>
    </aside>`;
  }

  function tags(tags = []) { return `<div class="tag-row">${tags.map((tag) => `<span class="tag ${tagClass(tag)}">${esc(tag)}</span>`).join("")}</div>`; }

  function caseCard(item) {
    return `<button class="case-card topic-colored ${state.selectedId === item.id ? "selected" : ""}" style="--topic-color:${safeTopicColor(item.color)}" data-select-case="${item.id}">
      <div class="case-card-title">${icon(item.category === "Máy in" ? "printer" : "windows", 17)}<span>${esc(item.title)}</span><span class="star favorite-toggle ${item.favorite ? "" : "off"}" role="button" tabindex="0" aria-label="${item.favorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}" data-action="toggle-case-favorite" data-id="${item.id}">${icon("star", 15)}</span></div>
      ${richTextToPlain(item.symptoms) ? `<p class="case-card-summary">${esc(richTextToPlain(item.symptoms).split("\n")[0])}</p>` : ""}
      <div class="case-card-meta">${tags(item.tags.slice(0, 4))}<span>${formatDate(item.updatedAt)}</span></div>
    </button>`;
  }

  function detailSection(type, title, content, iconName) {
    return `<section class="detail-section ${type}"><div class="section-heading"><span class="section-icon">${icon(iconName, 13)}</span>${title}</div>${content}</section>`;
  }

  function attachmentSource(file) {
    return file?.src || file?.url || "";
  }

  function attachmentsMarkup(files = [], className = "attachments", editable = false) {
    if (!files.length) return "";
    return `<div class="${className}">${files.map((file) => {
      const source = attachmentSource(file);
      const isImage = Boolean(source) && (file.type?.startsWith("image/") || /\.(avif|gif|jpe?g|png|svg|webp)([?#].*)?$/i.test(source) || source.startsWith("data:image/"));
      const alt = file.name || "Ảnh đính kèm";
      const previewAttrs = isImage ? `role="button" tabindex="0" aria-label="Phóng to ${esc(alt)}" data-action="open-image" data-image-src="${esc(source)}" data-image-alt="${esc(alt)}"` : "";
      const removeButton = editable ? `<button type="button" class="attachment-remove" data-action="remove-attachment" data-attachment-index="${files.indexOf(file)}" aria-label="Xóa ${esc(alt)}">${icon("trash", 13)}</button>` : "";
      return `<div class="attachment ${isImage ? "attachment-image" : ""}" ${previewAttrs}>${isImage ? `<img src="${esc(source)}" alt="${esc(alt)}" loading="lazy" />` : `<span>${icon("image", 17)}${esc(alt)}</span>`}${removeButton}</div>`;
    }).join("")}</div>`;
  }

  function attachmentEditor(itemAttachments = [], inputId = "attachment-input", urlInputId = "attachment-url", urlAction = "add-case-attachment-url") {
    const files = state.pendingAttachmentsReady ? state.pendingAttachments : itemAttachments;
    return `<section class="form-section attachment-section"><h3>${icon("image", 16)} Hình ảnh / Tệp đính kèm</h3>
      <label class="dropzone" for="${inputId}">${icon("upload", 24)}<span><strong>Kéo thả file vào đây</strong><small>hoặc chọn file (PNG, JPG, PDF...)</small></span><input id="${inputId}" type="file" multiple accept="image/*,.pdf,.txt,.log" /></label>
      <div class="attachment-url-field"><label for="${urlInputId}">URL hình ảnh</label><div class="attachment-url-row"><input id="${urlInputId}" type="url" placeholder="https://example.com/image.png" /><button type="button" class="button small" data-action="${urlAction}">${icon("plus", 13)} Thêm ảnh</button><a class="button small cloudinary-button" href="https://console.cloudinary.com/console/media_library" target="_blank" rel="noopener noreferrer">${icon("upload", 13)} Cloudinary</a></div><p class="field-help">Có thể mở Cloudinary để tải ảnh lên, sau đó dán Secure URL vào đây.</p></div>
      ${attachmentsMarkup(files, "pending-files", true)}</section>`;
  }

  function formExistingAttachments() {
    return state.view === "note-form" ? getNote(state.noteEditingId)?.attachments || [] : getCase(state.editingId)?.attachments || [];
  }

  function detailPanel(item) {
    if (!item) return `<div id="case-detail-panel" class="panel detail-panel empty" tabindex="-1"><div><div class="empty-icon">${icon("book", 26)}</div><h2>Chọn một case để xem</h2><p>Danh sách case và nội dung xử lý sẽ hiển thị tại đây.</p></div></div>`;
    const resolutionText = richTextToPlain(item.resolution);
    const steps = resolutionText.split(/\n+/).map((step) => step.trim()).filter(Boolean);
    const richSteps = richStepHtml(item.resolution);
    return `<article id="case-detail-panel" class="panel detail-panel" tabindex="-1">
      <div class="detail-top"><div class="detail-title"><span class="case-icon">${icon(item.category === "Máy in" ? "printer" : "windows", 21)}</span><div><h2>${esc(item.title)}</h2>${tags(item.tags)}</div></div>
        <div class="detail-actions"><button class="button small" data-action="edit-case">${icon("edit", 14)} Chỉnh sửa</button><button class="button small" data-action="duplicate-case">${icon("copy", 14)} Nhân bản</button><button class="button small danger" data-action="delete-case">${icon("trash", 14)} Xóa</button></div></div>
      <div class="info-grid"><div class="info-item"><label>Thiết bị / Phần mềm</label><strong>${esc(item.device || "Chưa cập nhật")}</strong></div><div class="info-item"><label>Hệ điều hành</label><strong>${esc(item.os || "Chưa cập nhật")}</strong></div><div class="info-item"><label>Trạng thái</label><strong>${esc(item.status)}</strong></div><div class="info-item"><label>Cập nhật</label><strong>${formatDateTime(item.updatedAt)}</strong></div></div>
      ${richTextToPlain(item.symptoms) ? detailSection("symptom", "Triệu chứng", richDisplay(item.symptoms), "alert") : ""}
      ${richTextToPlain(item.cause) ? detailSection("cause", "Nguyên nhân", richDisplay(item.cause), "help") : ""}
      ${resolutionText || item.commands?.trim() ? detailSection("resolution", "Các bước xử lý", `${steps.length > 1 || (steps.length && !hasRichFormatting(item.resolution)) ? `<ol class="steps">${(richSteps.length ? richSteps : steps.map(step => esc(step))).map(step => `<li>${richSteps.length ? step : esc(step)}</li>`).join("")}</ol>` : (resolutionText ? richDisplay(item.resolution) : "")}${item.commands?.trim() ? `<pre class="code-block"><button class="copy-code" data-copy-code="${esc(item.commands)}" title="Sao chép">${icon("copy", 14)}</button>${esc(item.commands)}</pre>` : ""}`, "check") : ""}
      ${richTextToPlain(item.result) || item.attachments?.length ? detailSection("result", "Kết quả / Ghi chú", `${richTextToPlain(item.result) ? richDisplay(item.result) : ""}${attachmentsMarkup(item.attachments || [])}`, "info") : ""}
    </article>`;
  }

  function topHeading(title, subtitle, actions = "") {
    return `<div class="page-heading"><div><p class="eyebrow">IT CASE NOTES</p><h1>${title}</h1><p class="subtle">${subtitle}</p></div><div class="heading-actions">${actions}</div></div>`;
  }

  function listToolbar() {
    return `<div class="toolbar"><div class="search-row"><label class="search-input">${icon("search", 17)}<input id="case-search" type="search" value="${esc(state.search)}" placeholder="Tìm lỗi, thiết bị, nguyên nhân, cách xử lý..." aria-label="Tìm kiếm case" /></label><button class="button primary" data-action="search">${icon("search", 15)} Tìm kiếm</button></div><div class="filters"><select class="select" data-filter="category"><option>Tất cả danh mục</option>${state.categories.map((category) => `<option ${state.category === category ? "selected" : ""}>${esc(category)}</option>`).join("")}</select><select class="select" data-filter="time"><option>Mới nhất</option><option ${state.time === "Cũ nhất" ? "selected" : ""}>Cũ nhất</option><option ${state.time === "Tên A-Z" ? "selected" : ""}>Tên A-Z</option></select><select class="select" data-filter="status"><option>Tất cả trạng thái</option><option ${state.status === "Đã xử lý" ? "selected" : ""}>Đã xử lý</option><option ${state.status === "Đang xác minh" ? "selected" : ""}>Đang xác minh</option></select></div></div>`;
  }

  function favoriteGroup(title, iconName, items, card, emptyTitle) {
    return `<section class="panel favorite-group"><div class="favorite-group-heading"><div><h2>${icon(iconName, 17)} ${title}</h2><span>${items.length} mục</span></div></div><div class="case-list">${items.length ? items.map(card).join("") : `<div class="empty compact-empty"><div><div class="empty-icon">${icon(iconName, 22)}</div><h3>${emptyTitle}</h3></div></div>`}</div></section>`;
  }

  function favoritesPage() {
    return `<div class="page favorites-page">${topHeading("Yêu thích", "Tập hợp các case và ghi chú bạn thường xuyên tra cứu", `<span class="favorite-total">${icon("star", 15)} ${favoriteCount()} mục yêu thích</span>`)}<div class="favorites-grid">${favoriteGroup("Case yêu thích", "grid", favoriteCases(), caseCard, "Chưa có case yêu thích")}${favoriteGroup("Ghi chú yêu thích", "book", favoriteNotes(), noteCard, "Chưa có ghi chú yêu thích")}</div></div>`;
  }

  function casesPage() {
    const items = filteredCases();
    const selected = items.some((item) => item.id === state.selectedId) ? getCase() : items[0];
    if (selected && state.selectedId !== selected.id) state.selectedId = selected.id;
    return `<div class="page">${topHeading("Tất cả case", "Tra cứu nhanh nguyên nhân và các bước xử lý sự cố IT", `<button class="button primary" data-action="add-case">${icon("plus", 15)} Thêm case</button>`)}<div class="workspace-grid"><section class="panel list-panel">${listToolbar()}<div class="result-count"><span>${items.length} case${state.search ? ` khớp “${esc(state.search)}”` : ""}</span><span>${icon("archive", 13)} Lưu tự động</span></div><div class="case-list">${items.length ? items.map(caseCard).join("") : `<div class="empty"><div><div class="empty-icon">${icon("search", 24)}</div><h3>Không tìm thấy case</h3><p>Thử từ khóa khác hoặc xóa bộ lọc.</p></div></div>`}</div></section>${detailPanel(selected)}</div></div>`;
  }

  function caseDetailPage() {
    const item = getCase();
    return `<div class="page detail-page">${topHeading("Chi tiết case", "Toàn bộ thông tin và hướng xử lý của case đang chọn", `<button class="button" data-action="back-to-cases">${icon("back", 14)} Quay lại danh sách</button>`)}${detailPanel(item)}</div>`;
  }

  function noteCard(item) {
    return `<button class="case-card note-card topic-colored ${state.noteSelectedId === item.id ? "selected" : ""}" style="--topic-color:${safeTopicColor(item.color)}" data-select-note="${item.id}">
      <div class="case-card-title">${icon("book", 17)}<span>${esc(item.title)}</span><span class="star favorite-toggle ${item.favorite ? "" : "off"}" role="button" tabindex="0" aria-label="${item.favorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}" data-action="toggle-note-favorite" data-id="${item.id}">${icon("star", 15)}</span></div>
      ${(item.noteName?.trim() || richTextToPlain(item.content)) ? `<p class="case-card-summary">${item.noteName?.trim() ? `<strong>${esc(item.noteName)}</strong>` : ""}${item.noteName?.trim() && richTextToPlain(item.content) ? " · " : ""}${richTextToPlain(item.content) ? esc(richTextToPlain(item.content)) : ""}</p>` : ""}
      <div class="case-card-meta">${tags([item.category, ...(item.tags || [])].slice(0, 5))}<span>${formatDate(item.updatedAt)}</span></div>
    </button>`;
  }

  function noteDetailPanel(item) {
    if (!item) return `<div id="note-detail-panel" class="panel detail-panel empty" tabindex="-1"><div><div class="empty-icon">${icon("book", 26)}</div><h2>Chọn một ghi chú để xem</h2><p>Nội dung ghi chú sẽ hiển thị tại đây.</p></div></div>`;
    return `<article id="note-detail-panel" class="panel detail-panel note-detail-panel" tabindex="-1">
      <div class="detail-top"><div class="detail-title"><span class="case-icon">${icon("book", 21)}</span><div><h2>${esc(item.title)}</h2>${tags([item.category, item.noteName, ...(item.tags || [])])}</div></div>
        <div class="detail-actions"><button class="button small ${item.favorite ? "favorite-active" : ""}" data-action="toggle-note-favorite" data-id="${item.id}">${icon("star", 14)} ${item.favorite ? "Bỏ yêu thích" : "Yêu thích"}</button><button class="button small" data-action="edit-note">${icon("edit", 14)} Chỉnh sửa</button><button class="button small" data-action="duplicate-note">${icon("copy", 14)} Nhân bản</button><button class="button small danger" data-action="delete-note">${icon("trash", 14)} Xóa</button></div></div>
      <div class="info-grid"><div class="info-item"><label>Danh mục</label><strong>${esc(item.category)}</strong></div><div class="info-item"><label>Tên ghi chú</label><strong>${esc(item.noteName)}</strong></div><div class="info-item"><label>Tạo ngày</label><strong>${formatDate(item.createdAt)}</strong></div><div class="info-item"><label>Cập nhật</label><strong>${formatDateTime(item.updatedAt)}</strong></div></div>
      ${richTextToPlain(item.content) ? detailSection("note-section note-content-panel", "Nội dung ghi chú", richDisplay(item.content), "book") : ""}
      ${item.commands ? detailSection("note-section note-command-section", "Lệnh CMD / PowerShell", `<pre class="code-block"><button class="copy-code" data-copy-code="${esc(item.commands)}" title="Sao chép">${icon("copy", 14)}</button>${esc(item.commands)}</pre>`, "command") : ""}
      ${richTextToPlain(item.result) || item.attachments?.length ? detailSection("note-section note-result-panel", "Kết quả và ghi chú", `${richTextToPlain(item.result) ? richDisplay(item.result) : ""}${attachmentsMarkup(item.attachments || [], "note-attachments")}`, "info") : ""}
    </article>`;
  }

  const revisionFields = {title:"Tiêu đề",category:"Danh mục",status:"Trạng thái",device:"Thiết bị",os:"Hệ điều hành",symptoms:"Triệu chứng",cause:"Nguyên nhân",resolution:"Các bước xử lý",commands:"Lệnh",result:"Kết quả",content:"Nội dung",noteName:"Tên ghi chú",tags:"Tag",referenceUrl:"Trang tham khảo",color:"Màu chủ đề",linkedIds:"Liên kết",messageGroup:"Nhóm lời nhắn"};
  function revisionSnapshot(item = {}) {
    return Object.fromEntries(Object.keys(revisionFields).map(key => {
      const value = item[key];
      if (key === "tags" || key === "linkedIds") return [key, Array.isArray(value) ? value.filter(entry => typeof entry === "string") : []];
      return [key, typeof value === "string" ? value : ""];
    }));
  }
  function normalizedRevisions(item) {
    return (Array.isArray(item.revisions) ? item.revisions : [])
      .filter(revision => revision && typeof revision.snapshot === "object" && revision.snapshot !== null)
      .map(revision => ({...revision, snapshot:revisionSnapshot(revision.snapshot)}));
  }
  function revisionsBeforeEdit(item, changes) {
    const before = revisionSnapshot(item);
    const after = revisionSnapshot({...item, ...changes});
    const revisions = normalizedRevisions(item);
    if (JSON.stringify(before) === JSON.stringify(after)) return revisions;
    return [{id:crypto.randomUUID(), savedAt:new Date().toISOString(), snapshot:before}, ...revisions].slice(0, 15);
  }
  function workflowItem(id) {
    return [...state.cases, ...state.notes].find(item => item.id === id && !item.deleted && item.kind !== "message");
  }
  function persistWorkflowItem(item) {
    item.updatedAt = new Date().toISOString();
    save();
    syncItem(state.cases.includes(item) ? "upsertCase" : "upsertNote", item);
  }
  function revisionDifferenceMarkup(item, revision) {
    const current = revisionSnapshot(item);
    const changed = Object.entries(revisionFields).filter(([key]) => JSON.stringify(revision.snapshot[key]) !== JSON.stringify(current[key]));
    return changed.map(([key, label]) => {
      const before = Array.isArray(revision.snapshot[key]) ? revision.snapshot[key].join(", ") : richTextToPlain(String(revision.snapshot[key] || ""));
      const after = Array.isArray(item[key]) ? item[key].join(", ") : richTextToPlain(String(item[key] || ""));
      return `<div class="revision-difference"><strong>${label}</strong><div><span>Bản đã lưu</span><p>${esc(before || "Trống")}</p></div><div><span>Hiện tại</span><p>${esc(after || "Trống")}</p></div></div>`;
    }).join("") || '<p class="subtle">Nội dung phiên bản này giống bản hiện tại.</p>';
  }
  function decorateDetailWorkflows() {
    const panel = document.querySelector("#case-detail-panel:not(.empty), #note-detail-panel:not(.empty)");
    if (!panel) return;
    const item = panel.id === "case-detail-panel" ? getCase() : getNote();
    if (!item) return;
    panel.querySelector(".detail-actions")?.insertAdjacentHTML("beforeend", `<button class="button small" data-export-guide="${esc(item.id)}">${icon("download",14)} Xuất hướng dẫn</button>`);
    const steps = [...panel.querySelectorAll(".steps [data-step-key]")];
    if (steps.length) {
      const count = steps.filter(input => input.checked).length;
      panel.querySelector(".resolution .section-heading")?.insertAdjacentHTML("beforeend", `<span class="step-progress" data-progress-count>${count}/${steps.length} bước</span>`);
    }
    const log = Array.isArray(item.workLog) ? item.workLog : [];
    const revisions = normalizedRevisions(item);
    panel.insertAdjacentHTML("beforeend", `<section class="workflow-panel"><details><summary>Nhật ký xử lý <span>${log.length} lần ghi nhận</span></summary><form class="work-log-form" data-work-log-form="${esc(item.id)}"><div class="field"><label for="work-log-note">Đã thử / Công việc thực hiện</label><textarea id="work-log-note" required maxlength="2000" rows="2" placeholder="Ví dụ: Cài lại driver từ hãng..."></textarea></div><div class="field"><label for="work-log-result">Kết quả</label><textarea id="work-log-result" maxlength="2000" rows="2" placeholder="Kết quả sau lần kiểm tra này..."></textarea></div><button class="button small primary" type="submit">Ghi nhật ký</button></form><ol class="work-log-list">${[...log].reverse().map(entry => `<li class="work-log-entry"><time datetime="${esc(entry.at)}">${formatDateTime(entry.at)}</time><p>${esc(entry.note)}</p>${entry.result ? `<p class="subtle">Kết quả · ${esc(entry.result)}</p>` : ""}</li>`).join("") || '<li class="subtle">Chưa có nhật ký xử lý.</li>'}</ol></details></section><section class="workflow-panel"><details><summary>Lịch sử chỉnh sửa <span>${revisions.length} phiên bản</span></summary><p class="field-help">Lưu tối đa 15 phiên bản nội dung. Khôi phục nội dung giữ các tệp đính kèm hiện tại.</p><div class="revision-list">${revisions.map(revision => `<details class="revision-preview"><summary>${formatDateTime(revision.savedAt)} · ${esc(revision.snapshot.title || item.title)}</summary>${revisionDifferenceMarkup(item, revision)}<button class="button small" data-restore-revision="${esc(revision.id)}" data-workflow-item="${esc(item.id)}">Khôi phục nội dung</button></details>`).join("") || '<p class="subtle">Phiên bản trước sẽ được lưu khi bạn chỉnh sửa nội dung.</p>'}</div></details></section><p class="item-sync-status" data-item-sync="${esc(item.id)}">${icon("check",14)} ${esc(getItemSyncStatus(item))}</p>`);
  }
  function closeGuideExport() {
    document.getElementById("guide-export-modal")?.remove();
  }
  function openGuideExport(item) {
    closeGuideExport();
    const node = document.createElement("div");
    node.id = "guide-export-modal";
    node.className = "workflow-modal";
    node.setAttribute("role", "dialog");
    node.setAttribute("aria-modal", "true");
    node.setAttribute("aria-labelledby", "guide-export-heading");
    node.innerHTML = `<section class="workflow-dialog"><div class="workflow-dialog-heading"><h2 id="guide-export-heading">Xuất hướng dẫn</h2><button class="button small" data-close-guide aria-label="Đóng xuất hướng dẫn">×</button></div><p>${esc(item.title)}</p><form id="guide-export-form" data-guide-item="${esc(item.id)}"><fieldset class="guide-sections"><legend>Phần đưa vào hướng dẫn</legend>${[["content","Nội dung và các bước xử lý"],["commands","Lệnh CMD / PowerShell"],["attachments","Hình ảnh / Tệp đính kèm"],["workLog","Nhật ký xử lý"]].map(([value,label]) => `<label><input type="checkbox" name="guide-section" value="${value}" ${value !== "workLog" ? "checked" : ""} /> ${label}</label>`).join("")}</fieldset><div class="message-actions"><button class="button" type="submit" name="format" value="markdown">Tải Markdown</button><button class="button primary" type="submit" name="format" value="print">In / Lưu PDF</button></div></form></section>`;
    document.body.append(node);
    node.querySelector("[data-close-guide]").focus();
  }
  function guideContentSections(item) {
    return [["Triệu chứng",item.symptoms],["Nguyên nhân",item.cause],["Các bước xử lý",item.resolution],["Nội dung",item.content],["Kết quả",item.result]].filter(([,value]) => richTextToPlain(value || "").trim());
  }
  function guideAttachments(item) {
    return (item.attachments || []).map(file => {
      const source = attachmentSource(file);
      const isImage = Boolean(source) && (file.type?.startsWith("image/") || /\.(avif|gif|jpe?g|png|svg|webp)([?#].*)?$/i.test(source) || source.startsWith("data:image/"));
      return {...file, source, isImage};
    }).filter(file => safeReference(file.source) || /^data:(image\/(png|jpeg|gif|webp)|application\/pdf|text\/plain);base64,/i.test(file.source));
  }
  function guideMarkdown(item, sections) {
    const plain = value => richTextToPlain(value || "");
    const lines = [`# ${plain(item.title)}`, "", `${item.category || ""}${item.device ? ` · ${item.device}` : ""}${item.os ? ` · ${item.os}` : ""}`, `Cập nhật ${formatDateTime(item.updatedAt)}`, ""];
    if (sections.has("content")) for (const [label,value] of guideContentSections(item)) lines.push(`## ${label}`, "", plain(value), "");
    if (sections.has("commands") && item.commands) lines.push("## Lệnh CMD / PowerShell", "", "```text", item.commands, "```", "");
    if (sections.has("attachments")) for (const file of guideAttachments(item)) lines.push(`${file.isImage ? "!" : ""}[${String(file.name || "Tệp đính kèm").replace(/[\[\]]/g, "")}](${file.source.replace(/\)/g, "%29")})`, "");
    if (sections.has("workLog") && item.workLog?.length) {
      lines.push("## Nhật ký xử lý", "");
      for (const entry of item.workLog) lines.push(`### ${formatDateTime(entry.at)}`, "", entry.note, entry.result ? `Kết quả · ${entry.result}` : "", "");
    }
    const reference = safeReference(item.referenceUrl);
    if (reference) lines.push("## Tham khảo", "", reference);
    return lines.join("\n");
  }
  function printGuide(item, sections) {
    const body = [`<h1>${esc(item.title)}</h1><p>${esc(item.category || "")}${item.device ? ` · ${esc(item.device)}` : ""}${item.os ? ` · ${esc(item.os)}` : ""}</p><p class="updated">Cập nhật ${formatDateTime(item.updatedAt)}</p>`];
    if (sections.has("content")) for (const [label,value] of guideContentSections(item)) body.push(`<section><h2>${label}</h2>${richDisplay(value)}</section>`);
    if (sections.has("commands") && item.commands) body.push(`<section><h2>Lệnh CMD / PowerShell</h2><pre>${esc(item.commands)}</pre></section>`);
    if (sections.has("attachments")) body.push(...guideAttachments(item).map(file => file.isImage ? `<figure><img src="${esc(file.source)}" alt="${esc(file.name || "Ảnh đính kèm")}" /></figure>` : `<p><a href="${esc(file.source)}">${esc(file.name || "Tệp đính kèm")}</a></p>`));
    if (sections.has("workLog") && item.workLog?.length) body.push(`<section><h2>Nhật ký xử lý</h2>${item.workLog.map(entry => `<h3>${formatDateTime(entry.at)}</h3><p>${esc(entry.note)}</p>${entry.result ? `<p>Kết quả · ${esc(entry.result)}</p>` : ""}`).join("")}</section>`);
    const reference = safeReference(item.referenceUrl);
    if (reference) body.push(`<section><h2>Tham khảo</h2><a href="${esc(reference)}">${esc(reference)}</a></section>`);
    document.getElementById("guide-print-frame")?.remove();
    const frame = document.createElement("iframe");
    frame.id = "guide-print-frame";
    frame.title = "Bản in hướng dẫn";
    frame.style.cssText = "position:fixed;width:1px;height:1px;left:-10000px;border:0";
    frame.onload = async () => {
      const images = [...frame.contentDocument.images];
      await Promise.all(images.map(image => image.complete ? Promise.resolve() : new Promise(resolve => { image.onload = resolve; image.onerror = resolve; setTimeout(resolve,5000); })));
      frame.contentWindow.focus();
      frame.contentWindow.print();
    };
    frame.srcdoc = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>${esc(item.title)}</title><style>body{font:14px/1.6 Arial,sans-serif;color:#172b42;max-width:900px;margin:30px auto;padding:0 24px}h1{font-size:26px}h2{font-size:18px;margin-top:24px;border-bottom:1px solid #ddd}h3{font-size:14px}.updated{color:#536176;font-size:12px}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f0f2f6;padding:14px;border:1px solid #ccd1dc}img{max-width:100%;max-height:700px}p{white-space:pre-wrap;overflow-wrap:anywhere}figure{margin:16px 0}a{color:#40329f}@page{margin:18mm}section{break-inside:avoid}</style></head><body>${body.join("")}</body></html>`;
    document.body.append(frame);
  }
  document.addEventListener("change", event => {
    const input = event.target.closest("[data-step-key]");
    if (!input) return;
    const item = getCase();
    if (!item) return;
    const panel = input.closest("#case-detail-panel");
    if (!panel) return;
    item.stepProgress = {...item.stepProgress, [input.dataset.stepKey]:input.checked};
    persistWorkflowItem(item);
    const steps = [...panel.querySelectorAll("[data-step-key]")];
    const counter = panel.querySelector("[data-progress-count]");
    if (counter) counter.textContent = `${steps.filter(step => step.checked).length}/${steps.length} bước`;
  });
  document.addEventListener("click", event => {
    const exportButton = event.target.closest("[data-export-guide]");
    if (exportButton) { const item = workflowItem(exportButton.dataset.exportGuide); if (item) openGuideExport(item); return; }
    if (event.target.closest("[data-close-guide]") || event.target.id === "guide-export-modal") { closeGuideExport(); return; }
    const restore = event.target.closest("[data-restore-revision]");
    if (!restore) return;
    const item = workflowItem(restore.dataset.workflowItem);
    const revision = item ? normalizedRevisions(item).find(entry => entry.id === restore.dataset.restoreRevision) : null;
    if (!revision || !confirm("Khôi phục nội dung phiên bản này? Nội dung hiện tại sẽ được lưu vào lịch sử.")) return;
    const revisions = revisionsBeforeEdit(item, revision.snapshot);
    const requestedLinks = Array.isArray(revision.snapshot.linkedIds) ? revision.snapshot.linkedIds : [];
    Object.assign(item, revision.snapshot, {revisions,verifiedAt:null});
    const relatedChanges = applyRelatedLinks(item, requestedLinks);
    persistWorkflowItem(item);
    syncRelatedChanges(relatedChanges.filter(entry => entry.id !== item.id));
    render(); toast("Đã khôi phục nội dung phiên bản.");
  });
  document.addEventListener("submit", event => {
    const logForm = event.target.closest("[data-work-log-form]");
    if (logForm) {
      event.preventDefault();
      const item = workflowItem(logForm.dataset.workLogForm);
      const note = logForm.querySelector("#work-log-note").value.trim();
      const result = logForm.querySelector("#work-log-result").value.trim();
      if (!item || !note) return;
      item.workLog = [...(item.workLog || []), {id:crypto.randomUUID(),at:new Date().toISOString(),note,result}];
      persistWorkflowItem(item); render();
      document.querySelector(".work-log-form")?.closest("details")?.setAttribute("open", "");
      toast("Đã ghi nhật ký xử lý."); return;
    }
    if (event.target.id !== "guide-export-form") return;
    event.preventDefault();
    const item = workflowItem(event.target.dataset.guideItem);
    if (!item) return;
    const sections = new Set([...event.target.querySelectorAll('[name="guide-section"]:checked')].map(input => input.value));
    if (event.submitter?.value === "print") printGuide(item, sections);
    else {
      const blob = new Blob([guideMarkdown(item, sections)], {type:"text/markdown;charset=utf-8"});
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${normalizeSearch(item.title).replace(/[^a-z0-9]+/g,"-").slice(0,80) || "huong-dan"}.md`;
      link.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
    }
    closeGuideExport();
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeGuideExport(); });

  function imageLightbox() {
    if (!state.lightbox) return "";
    return `<div class="image-lightbox" role="dialog" aria-modal="true" aria-label="Xem ảnh phóng to"><div class="image-lightbox-content"><button class="image-lightbox-close" type="button" data-action="close-image" aria-label="Đóng ảnh">×</button><img src="${esc(state.lightbox.src)}" alt="${esc(state.lightbox.alt)}" /></div></div>`;
  }
  function cloudinaryPopup() {
    if (!state.cloudinaryOpen) return "";
    const url = "https://console.cloudinary.com/console/media_library";
    return `<div class="cloudinary-modal" data-action="close-cloudinary" role="dialog" aria-modal="true" aria-labelledby="cloudinary-heading"><section class="cloudinary-dialog"><div class="cloudinary-dialog-heading"><div><p class="eyebrow">IMAGE STORAGE</p><h2 id="cloudinary-heading">Cloudinary</h2></div><button type="button" class="image-lightbox-close" data-action="close-cloudinary" aria-label="Đóng Cloudinary">×</button></div><p class="cloudinary-dialog-help">Tải ảnh lên Cloudinary ngay trong cửa sổ này, sau đó sao chép Secure URL vào ô URL hình ảnh.</p><iframe src="${url}" title="Cloudinary Media Library" loading="lazy"></iframe><div class="cloudinary-dialog-footer"><span>Nếu Cloudinary không cho phép nhúng, hãy mở trang quản lý ở nút bên dưới.</span><a class="button small" href="${url}" target="_blank" rel="noopener noreferrer">Mở Cloudinary riêng</a><button type="button" class="button small primary" data-action="close-cloudinary">Đóng</button></div></section></div>`;
  }

  function notesPage() {
    const items = filteredNotes();
    const selected = items.some((item) => item.id === state.noteSelectedId) ? getNote() : items[0];
    if (selected && state.noteSelectedId !== selected.id) state.noteSelectedId = selected.id;
    return `<div class="page notes-page">${topHeading("Ghi chú", "Lưu nhanh các kiến thức, lệnh thường dùng và kết quả cần nhớ", `<button class="button primary" data-action="add-note">${icon("plus", 15)} Thêm ghi chú</button>`)}<div class="workspace-grid"><section class="panel list-panel note-list-panel"><div class="toolbar"><div class="search-row"><label class="search-input">${icon("search", 17)}<input id="note-search" type="search" value="${esc(state.noteSearch)}" placeholder="Tìm trong ghi chú, lệnh, danh mục..." aria-label="Tìm kiếm ghi chú" /></label><button class="button primary" data-action="search-notes">${icon("search", 15)} Tìm kiếm</button></div><div class="filters note-filters"><select class="select" data-note-filter="category"><option>Tất cả danh mục</option>${state.categories.map((category) => `<option ${state.noteCategory === category ? "selected" : ""}>${esc(category)}</option>`).join("")}</select></div></div><div class="result-count"><span>${items.length} ghi chú${state.noteSearch ? ` khớp “${esc(state.noteSearch)}”` : ""}</span><span>${icon("archive", 13)} Lưu tự động</span></div><div class="case-list">${items.length ? items.map(noteCard).join("") : `<div class="empty"><div><div class="empty-icon">${icon("book", 24)}</div><h3>Chưa có ghi chú phù hợp</h3><p>Thử từ khóa khác hoặc tạo ghi chú mới.</p></div></div>`}</div></section>${noteDetailPanel(selected)}</div></div>`;
  }

  function noteDetailPage() {
    const item = getNote();
    return `<div class="page note-detail-page">${topHeading("Chi tiết ghi chú", "Toàn bộ nội dung ghi chú đang chọn", `<button class="button" data-action="back-to-notes">${icon("back", 14)} Quay lại ghi chú</button>`)}${noteDetailPanel(item)}</div>`;
  }

  function noteFormPage() {
    const item = getNote(state.noteEditingId) || { title: "", category: state.categories[0], noteName: "", content: "", commands: "", result: "", color: DEFAULT_TOPIC_COLOR, attachments: [] };
    const isEdit = Boolean(state.noteEditingId);
    return `<div class="page note-form-page">${topHeading(isEdit ? "Chỉnh sửa ghi chú" : "Thêm ghi chú", isEdit ? "Cập nhật nội dung ghi chú và lệnh cần nhớ" : "Lưu nhanh kiến thức hoặc lệnh hỗ trợ IT để tra cứu lại", `<button class="button" data-action="back-to-notes">${icon("back", 14)} Quay lại ghi chú</button>`)}<form id="note-form" class="panel form-panel note-form"><div class="form-layout"><div><section class="form-section"><h3>${icon("book", 16)} Thông tin ghi chú</h3><div class="form-grid"><div class="field full"><label for="note-title">Tiêu đề <span class="required">*</span></label><input id="note-title" required value="${esc(item.title)}" placeholder="Ví dụ: Kiểm tra Print Spooler" /></div><div class="field"><label for="note-category">Danh mục</label><select id="note-category" class="select">${state.categories.map((category) => `<option ${item.category === category ? "selected" : ""}>${esc(category)}</option>`).join("")}</select></div><div class="field"><label for="note-name">Tên ghi chú <span class="required">*</span></label><input id="note-name" required value="${esc(item.noteName)}" placeholder="Ví dụ: Print Spooler" /></div><div class="field topic-color-field"><label for="topic-color">Màu chủ đề</label><div class="topic-color-control"><input id="topic-color" class="color-picker" type="color" value="${safeTopicColor(item.color)}" /><span>Thẻ bên ngoài sẽ dùng màu này</span></div></div><div class="field full"><label for="note-content">Nội dung ghi chú <span class="optional">(tùy chọn)</span></label><textarea id="note-content" class="tall" placeholder="Ghi nội dung cần nhớ nếu có...">${esc(item.content)}</textarea></div><div class="field full"><label for="note-commands">Lệnh CMD / PowerShell</label><textarea id="note-commands" placeholder="Có thể sao chép trực tiếp khi cần...">${esc(item.commands || "")}</textarea></div><div class="field full"><label for="note-result">Kết quả và ghi chú</label><textarea id="note-result" placeholder="Kết quả, lưu ý hoặc điều kiện áp dụng...">${esc(item.result || "")}</textarea></div></div></section></div><aside class="form-side">${attachmentEditor(item.attachments || [], "note-attachment-input", "note-attachment-url", "add-note-attachment-url")}</aside></div><div class="form-footer"><button type="button" class="button" data-action="back-to-notes">Hủy</button><button type="submit" class="button primary">${icon("check", 15)} ${isEdit ? "Lưu thay đổi" : "Lưu ghi chú"}</button></div></form></div>`;
  }

  function tagsEditor(values = [], editorId = "tag-editor", inputId = "tag-input") {
    return `<div class="tag-input" id="${editorId}">${values.map((tag) => `<span class="tag">${esc(tag)} <button type="button" data-remove-tag="${esc(tag)}" aria-label="Xóa tag">×</button></span>`).join("")}<input id="${inputId}" placeholder="Thêm tag rồi Enter" /></div>`;
  }

  function formPage() {
    const item = getCase(state.editingId) || { title: "", category: state.categories[0], status: "Đang xác minh", device: "", os: "", symptoms: "", cause: "", resolution: "", commands: "", result: "", color: DEFAULT_TOPIC_COLOR, tags: [], attachments: [] };
    const isEdit = Boolean(state.editingId);
    return `<div class="page">${topHeading(isEdit ? "Chỉnh sửa case" : "Thêm case mới", isEdit ? "Cập nhật nguyên nhân, giải pháp hoặc ghi chú cho case" : "Ghi lại sự cố và các bước xử lý để dùng lại sau này", `<button class="button" data-action="cancel-form">${icon("back", 14)} Quay lại</button>`)}<form id="case-form" class="panel form-panel"><div class="form-layout"><div><section class="form-section"><h3>${icon("info", 16)} Thông tin case</h3><div class="form-grid"><div class="field full"><label for="title">Tiêu đề <span class="required">*</span></label><input id="title" required value="${esc(item.title)}" placeholder="Ví dụ: Không thể kết nối máy in qua USB" /></div><div class="field"><label for="category">Danh mục <span class="required">*</span></label><select id="category" class="select" required>${state.categories.map((category) => `<option ${item.category === category ? "selected" : ""}>${esc(category)}</option>`).join("")}</select></div><div class="field"><label for="status">Trạng thái</label><select id="status" class="select"><option ${item.status === "Đang xác minh" ? "selected" : ""}>Đang xác minh</option><option ${item.status === "Đã xử lý" ? "selected" : ""}>Đã xử lý</option></select></div><div class="field topic-color-field"><label for="topic-color">Màu chủ đề</label><div class="topic-color-control"><input id="topic-color" class="color-picker" type="color" value="${safeTopicColor(item.color)}" /><span>Thẻ bên ngoài sẽ dùng màu này</span></div></div><div class="field"><label for="device">Thiết bị / Phần mềm</label><input id="device" value="${esc(item.device)}" placeholder="HP M211dw, Outlook..." /></div><div class="field"><label for="os">Hệ điều hành</label><input id="os" value="${esc(item.os)}" placeholder="Windows 11 25H2" /></div><div class="field full"><label for="symptoms">Triệu chứng <span class="optional">(tùy chọn)</span></label><textarea id="symptoms" placeholder="Mô tả dấu hiệu, thông báo lỗi nếu có...">${esc(item.symptoms)}</textarea></div><div class="field full"><label for="cause">Nguyên nhân</label><textarea id="cause" placeholder="Có thể ghi nguyên nhân chưa xác minh để cập nhật sau...">${esc(item.cause)}</textarea></div></div></section><section class="form-section"><h3>${icon("check", 16)} Cách xử lý <span class="optional">(tùy chọn)</span></h3><div class="field"><label for="resolution">Các bước xử lý (mỗi dòng là một bước)</label><textarea id="resolution" class="tall" placeholder="1. Kiểm tra...\n2. Cài lại...">${esc(item.resolution)}</textarea></div><div class="field" style="margin-top:13px"><label for="commands">Lệnh CMD / PowerShell</label><textarea id="commands" placeholder="Có thể sao chép trực tiếp khi xử lý...">${esc(item.commands || "")}</textarea></div></section><section class="form-section"><h3>${icon("info", 16)} Kết quả và ghi chú</h3><div class="field"><label for="result">Kết quả / Ghi chú</label><textarea id="result" placeholder="Kết quả sau khi xử lý, lưu ý cho lần sau...">${esc(item.result || "")}</textarea></div></section></div><aside class="form-side"><section class="form-section"><h3>${icon("folder", 16)} Tag / Từ khóa</h3><div class="field">${tagsEditor(item.tags || [])}<p class="field-help">Tag giúp tìm kiếm case nhanh hơn.</p></div></section>${attachmentEditor(item.attachments || [])}</aside></div><div class="form-footer"><button type="button" class="button" data-action="cancel-form">Hủy</button><button type="submit" class="button primary">${icon("check", 15)} ${isEdit ? "Lưu thay đổi" : "Lưu case"}</button></div></form></div>`;
  }

  function searchPage() {
    const items = filteredCases();
    return `<div class="page search-page">${topHeading("Tìm kiếm case", "Tìm toàn văn trên tiêu đề, triệu chứng, nguyên nhân, giải pháp, tag và mã lỗi")}<div class="search-hero"><label class="search-input">${icon("search", 18)}<input id="global-search" type="search" value="${esc(state.search)}" placeholder="Ví dụ: Unspecified, Print Spooler, HP M211dw..." /></label><button class="button primary" data-action="search">${icon("search", 15)} Tìm kiếm</button></div><div class="result-count" style="padding-left:0"><span>${items.length} kết quả</span><span>Không cần bấm Enter, kết quả cập nhật tức thời</span></div><div class="search-results">${items.length ? items.map((item) => `<article class="search-result" data-select-case="${item.id}"><span class="case-icon">${icon(item.category === "Máy in" ? "printer" : "windows", 19)}</span><div><h3>${esc(item.title)}</h3>${richTextToPlain(item.symptoms) ? `<p>${esc(richTextToPlain(item.symptoms).split("\n")[0])}</p>` : ""}${tags(item.tags)}</div><small class="subtle">${formatDate(item.updatedAt)}</small></article>`).join("") : `<div class="panel empty"><div><div class="empty-icon">${icon("search", 24)}</div><h3>Chưa có kết quả phù hợp</h3><p>Thử tên thiết bị, mã lỗi hoặc một từ khóa trong cách xử lý.</p></div></div>`}</div></div>`;
  }

  function categoriesPage() {
    return `<div class="page">${topHeading("Danh mục", "Nhóm case theo hệ điều hành, thiết bị, phần mềm và loại sự cố", `<button class="button primary" data-action="add-category">${icon("plus", 15)} Thêm danh mục</button>`)}<div class="categories-grid">${state.categories.map((category, index) => { const count = activeCases().filter((item) => item.category === category).length; return `<article class="category-card"><span class="category-color" style="background:${categoryColors[index % categoryColors.length]}">${icon(index < 2 ? "windows" : "folder", 18)}</span><div class="category-info"><strong>${esc(category)}</strong><small>${count} case</small></div><button class="more" data-edit-category="${esc(category)}" aria-label="Tùy chọn ${esc(category)}">${icon("more", 17)}</button></article>`; }).join("")}</div></div>`;
  }

  function settingsPage() {
    const deletedCases = state.cases.filter((item) => item.deleted);
    const deletedNotes = state.notes.filter((item) => item.deleted);
    const deleted = [...deletedCases.map((item) => `<div class="trash-row"><div><strong>${esc(item.title)}</strong><small>Case · Xóa lần cuối: ${formatDate(item.updatedAt)}</small></div><div class="trash-actions"><button class="button small" data-restore-case="${item.id}">${icon("refresh", 13)} Khôi phục</button><button class="button small danger" data-delete-trash-case="${item.id}">${icon("trash", 13)} Xóa vĩnh viễn</button></div></div>`), ...deletedNotes.map((item) => `<div class="trash-row"><div><strong>${esc(item.title)}</strong><small>${item.kind === "knowledge" ? "Kiến thức" : "Ghi chú"} · Xóa lần cuối: ${formatDate(item.updatedAt)}</small></div><div class="trash-actions"><button class="button small" data-restore-note="${item.id}">${icon("refresh", 13)} Khôi phục</button><button class="button small danger" data-delete-trash-note="${item.id}">${icon("trash", 13)} Xóa vĩnh viễn</button></div></div>`)].join("");
    const deletedCount = deletedCases.length + deletedNotes.length;
    return `<div class="page">${topHeading("Cài đặt & Sao lưu", "Bảo vệ dữ liệu cục bộ và điều chỉnh cách hiển thị sổ tay")}
      <div class="settings-grid"><section class="settings-card"><h3>${icon("archive", 18)} Sao lưu dữ liệu</h3><p>Xuất toàn bộ case, danh mục, tag và ảnh đính kèm thành một file JSON để lưu trữ hoặc chuyển sang máy khác.</p><button class="button primary" data-action="export">${icon("download", 15)} Xuất bản sao</button><div class="setting-row"><span>Khôi phục dữ liệu</span><button class="button small" data-action="import">${icon("upload", 13)} Chọn file khôi phục</button></div><input id="settings-import" class="sr-only" type="file" accept="application/json,.json" /></section>
      <section class="settings-card"><h3>${icon("palette", 18)} Giao diện</h3><p>Tùy chỉnh giao diện và số lượng case hiển thị trong danh sách.</p><div class="setting-row"><span>Chế độ màu</span><select class="select" style="width:130px" data-setting="theme"><option value="light" ${state.theme === "light" ? "selected" : ""}>Sáng (Light)</option><option value="dark" ${state.theme === "dark" ? "selected" : ""}>Tối (Dark)</option></select></div><div class="setting-row"><span>Số case hiển thị</span><select class="select" style="width:130px" data-setting="pageSize"><option ${state.pageSize === "20" ? "selected" : ""}>20 case / trang</option><option ${state.pageSize === "50" ? "selected" : ""}>50 case / trang</option></select></div></section>
      <section class="settings-card" style="grid-column:1/-1"><div class="setup-heading"><h3>${icon("trash", 18)} Thùng rác ${deletedCount ? `<span class="tag red">${deletedCount}</span>` : ""}</h3>${deletedCount ? `<button class="button small danger" data-action="empty-trash">${icon("trash", 13)} Xóa nhanh tất cả</button>` : ""}</div><p>Case và ghi chú đã xóa mềm được giữ lại để khôi phục khi cần.</p>${deletedCount ? `<div class="trash-list">${deleted}</div>` : `<span class="subtle">Thùng rác đang trống.</span>`}</section></div></div>`;
  }

  function normalizeSearch(value) { return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase(); }
  function commandPanel(value) {
    return `<div class="command-list"><div class="command-heading">CMD / PowerShell <button class="button small" data-copy-code="${esc(value)}">Sao chép tất cả</button></div>${value.split("\n").filter(line => line.trim()).map(line => `<div class="command-line"><code>${esc(line)}</code><button class="button small" data-copy-code="${esc(line)}" aria-label="Sao chép lệnh ${esc(line)}">Sao chép</button></div>`).join("")}</div>`;
  }
  function unifiedSearchPage() {
    const filters = currentSearchFilters();
    const kinds = {case:"Case", note:"Ghi chú", knowledge:"Kiến thức", message:"Lời nhắn"};
    const entries = [
      ...state.cases.map(item => ({item, type:"case"})),
      ...state.notes.map(item => ({item, type:item.kind === "knowledge" ? "knowledge" : item.kind === "message" ? "message" : "note"}))
    ].filter(({item, type}) => !item.deleted && matches(item)
      && (filters.type === "all" || filters.type === type)
      && (filters.category === "all" || filters.category === item.category)
      && (filters.verified === "all" || (type === "case" && Boolean(item.verifiedAt) === (filters.verified === "yes"))));
    const categories = [...new Set([...state.categories, filters.category].filter(name => name && name !== "all"))];
    const groups = Object.entries(kinds).filter(([type]) => filters.type === "all" || filters.type === type).map(([type, label]) => {
      const items = entries.filter(entry => entry.type === type);
      if (!items.length) return "";
      return `<section class="search-group" aria-label="${label}"><h2>${label} (${items.length})</h2>${items.map(({item}) => {
        const action = type === "case" ? `data-select-case="${esc(item.id)}"` : type === "message" ? `data-search-message="${esc(item.id)}"` : `data-select-note="${esc(item.id)}"`;
        return `<button class="search-hit" ${action}><strong>${highlightSearchText(item.title, state.search)}</strong><span>${esc(item.category || label)} · ${highlightSearchText(searchSnippet(item, state.search), state.search)}</span></button>`;
      }).join("")}</section>`;
    }).join("");
    return `<div class="page unified-search-page"><h1>Tìm kiếm chung</h1><label class="search-input"><input id="global-search" aria-label="Tìm kiếm chung" type="search" value="${esc(state.search)}" placeholder="Tìm case, kiến thức, lời nhắn..." /></label><div class="search-filter-bar"><label>Loại nội dung<select class="select" data-search-filter="type"><option value="all">Tất cả nội dung</option>${Object.entries(kinds).map(([type,label]) => `<option value="${type}" ${filters.type === type ? "selected" : ""}>${label}</option>`).join("")}</select></label><label>Danh mục<select class="select" data-search-filter="category"><option value="all">Tất cả danh mục</option>${categories.map(name => `<option value="${esc(name)}" ${filters.category === name ? "selected" : ""}>${esc(name)}</option>`).join("")}</select></label><label>Kiểm chứng<select class="select" data-search-filter="verified"><option value="all">Tất cả</option><option value="yes" ${filters.verified === "yes" ? "selected" : ""}>Case đã kiểm chứng</option><option value="no" ${filters.verified === "no" ? "selected" : ""}>Case chưa kiểm chứng</option></select></label><button class="button" data-reset-search>Làm mới bộ lọc</button></div><form id="save-search-form" class="save-search-form"><label class="sr-only" for="saved-search-name">Tên bộ lọc</label><input class="input" id="saved-search-name" placeholder="Tên bộ lọc thường dùng" maxlength="60" required /><button class="button" type="submit">Lưu bộ lọc</button></form><div class="saved-searches">${readSavedSearches().map(filter => `<span class="saved-search"><button class="button small" data-apply-search="${esc(filter.id)}">${esc(filter.name)}</button><button class="button small" data-delete-search="${esc(filter.id)}" aria-label="Xóa bộ lọc ${esc(filter.name)}">×</button></span>`).join("")}</div><p class="search-count" role="status">${entries.length} kết quả</p>${groups || '<div class="panel empty"><p>Không có kết quả phù hợp. Thử từ khóa khác hoặc mở rộng bộ lọc.</p></div>'}</div>`;
  }

  function currentSearchFilters() {
    state.searchFilters ||= {type:"all", category:"all", verified:"all"};
    return state.searchFilters;
  }
  function highlightSearchText(value = "", query = "") {
    const source = String(value ?? "");
    const search = normalizeSearch(String(query).trim());
    if (!search) return esc(source);
    let normalized = "";
    const starts = [];
    const ends = [];
    let offset = 0;
    for (const character of source) {
      const folded = normalizeSearch(character);
      normalized += folded;
      for (let index = 0; index < folded.length; index++) {
        starts.push(offset);
        ends.push(offset + character.length);
      }
      if (!folded && ends.length) ends[ends.length - 1] = offset + character.length;
      offset += character.length;
    }
    let output = "";
    let sourceOffset = 0;
    let match = normalized.indexOf(search);
    while (match !== -1) {
      const start = starts[match];
      const end = ends[match + search.length - 1];
      output += `${esc(source.slice(sourceOffset, start))}<mark>${esc(source.slice(start, end))}</mark>`;
      sourceOffset = end;
      match = normalized.indexOf(search, match + search.length);
    }
    return output + esc(source.slice(sourceOffset));
  }
  function searchSnippet(item, query) {
    const fields = [item.symptoms, item.content, item.cause, item.resolution, item.commands, item.result, item.device, item.os, ...(item.tags || [])].map(value => richTextToPlain(value || "")).filter(Boolean);
    const search = normalizeSearch(String(query).trim());
    const text = fields.find(value => search && normalizeSearch(value).includes(search)) || fields[0] || item.noteName || "";
    const position = search ? normalizeSearch(text).indexOf(search) : 0;
    const start = Math.max(0, position - 50);
    return `${start ? "…" : ""}${text.slice(start, start + 180)}${text.length > start + 180 ? "…" : ""}`;
  }
  function readSavedSearches() {
    try {
      const saved = JSON.parse(localStorage.getItem("itcn-search-filters-v1") || "[]");
      return Array.isArray(saved) ? saved.filter(filter => filter && typeof filter.id === "string" && typeof filter.name === "string") : [];
    } catch { return []; }
  }
  function writeSavedSearches(filters) {
    try {
      localStorage.setItem("itcn-search-filters-v1", JSON.stringify(filters));
      return true;
    } catch {
      toast("Không lưu được bộ lọc trên trình duyệt. Kiểm tra dung lượng lưu trữ.", "error");
      return false;
    }
  }
  document.addEventListener("change", event => {
    const field = event.target.dataset.searchFilter;
    if (!field || !["type", "category", "verified"].includes(field)) return;
    currentSearchFilters()[field] = event.target.value;
    render();
  });
  document.addEventListener("submit", event => {
    if (event.target.id !== "save-search-form") return;
    event.preventDefault();
    const name = document.getElementById("saved-search-name").value.trim();
    if (!name) return;
    const filters = readSavedSearches();
    const current = {...currentSearchFilters(), query:state.search};
    const existing = filters.find(filter => filter.name.toLocaleLowerCase("vi") === name.toLocaleLowerCase("vi"));
    const next = {id:existing?.id || `search-${Date.now()}-${Math.random().toString(36).slice(2,7)}`, name, ...current};
    if (writeSavedSearches([...filters.filter(filter => filter.id !== next.id), next])) {
      render();
      toast("Đã lưu bộ lọc trên trình duyệt.");
    }
  });
  document.addEventListener("click", event => {
    const reset = event.target.closest("[data-reset-search]");
    if (reset) {
      state.searchFilters = {type:"all", category:"all", verified:"all"};
      state.search = "";
      render();
      focusSearch("global-search");
      return;
    }
    const apply = event.target.closest("[data-apply-search]");
    if (apply) {
      const saved = readSavedSearches().find(filter => filter.id === apply.dataset.applySearch);
      if (!saved) return;
      state.searchFilters = {
        type:["case", "note", "knowledge", "message"].includes(saved.type) ? saved.type : "all",
        category:typeof saved.category === "string" ? saved.category : "all",
        verified:["yes", "no"].includes(saved.verified) ? saved.verified : "all"
      };
      state.search = typeof saved.query === "string" ? saved.query : "";
      render();
      return;
    }
    const remove = event.target.closest("[data-delete-search]");
    if (remove) {
      if (writeSavedSearches(readSavedSearches().filter(filter => filter.id !== remove.dataset.deleteSearch))) render();
      return;
    }
    const message = event.target.closest("[data-search-message]");
    if (message) {
      const item = state.notes.find(item => item.id === message.dataset.searchMessage && item.kind === "message" && !item.deleted);
      if (!item) return;
      state.view = "messages";
      state.messagePopupId = item.id;
      state.messageEditor = null;
      render();
    }
  });
  document.addEventListener("keydown", event => {
    if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
    event.preventDefault();
    if (typeof autoCaptureDraft === "function") autoCaptureDraft();
    state.view = "search";
    render();
    focusSearch("global-search");
  });
  function decodeExtendedItem(item) {
    const metadata = (item.attachments || []).find(file => file.type === "itcn-metadata");
    if (metadata?.kind === "purged") return {id:item.id, kind:"purged", deleted:true, updatedAt:item.updatedAt};
    const isCase = Boolean(item.status || item.symptoms || item.resolution);
    return {...item, ...(metadata ? {kind:metadata.kind, verifiedAt:isCase ? metadata.verifiedAt : null, linkedIds:metadata.linkedIds, referenceUrl:metadata.referenceUrl || "", color:safeTopicColor(metadata.color || item.color), tags:metadata.tags || item.tags || [], configuration:metadata.configuration, stepProgress:metadata.stepProgress || {}, workLog:metadata.workLog || [], revisions:metadata.revisions || [], messageGroup:metadata.messageGroup || "", pinned:Boolean(metadata.pinned)} : {color:safeTopicColor(item.color), tags:item.tags || []}), attachments:(item.attachments || []).filter(file => file.type !== "itcn-metadata")};
  }
  const caseTemplates = {
    "Máy in": {symptoms:"Model máy in:\nKết nối USB / LAN:\nThông báo lỗi:", resolution:"Kiểm tra nguồn và kết nối máy in.\nKiểm tra hàng đợi và Print Spooler.\nKiểm tra driver đúng model.\nIn trang thử và xác nhận với người dùng."},
    "Mạng / Internet": {symptoms:"Thiết bị:\nIP / DNS / Gateway:\nPhạm vi ảnh hưởng:\nThông báo lỗi:", resolution:"Kiểm tra cáp hoặc Wi-Fi.\nKiểm tra IP, DNS và gateway.\nKiểm tra truy cập nội bộ và Internet.\nXác nhận kết nối sau xử lý."},
    "Microsoft 365": {symptoms:"Ứng dụng và phiên bản:\nThông báo lỗi:\nThời điểm bắt đầu:", resolution:"Kiểm tra tài khoản và giấy phép.\nKiểm tra đăng nhập trên trình duyệt.\nKiểm tra cấu hình ứng dụng.\nThử lại chức năng và xác nhận kết quả."},
    "Windows": {symptoms:"Phiên bản Windows:\nThiết bị:\nMã lỗi:\nThay đổi gần nhất:", resolution:"Ghi nhận lỗi và phạm vi ảnh hưởng.\nKiểm tra cập nhật và nhật ký hệ thống.\nThực hiện biện pháp phù hợp.\nKhởi động lại nếu cần và kiểm tra kết quả."}
  };
  function recentItems() { try { return JSON.parse(localStorage.getItem("itcn-recent") || "[]"); } catch { return []; } }
  const sortLabels = {"created-desc":"Ngày tạo: mới nhất", "created-asc":"Ngày tạo: cũ nhất", "title-asc":"Tên: A–Z", "title-desc":"Tên: Z–A", "category-asc":"Danh mục: A–Z", "category-desc":"Danh mục: Z–A"};
  function sortItems(items, key) {
    const [field, direction] = (state.sortOrders[key] || "created-desc").split("-");
    return items.sort((a,b) => {
      const comparison = field === "created" ? (new Date(a.createdAt).getTime() || 0) - (new Date(b.createdAt).getTime() || 0) : String(a[field] || "").localeCompare(String(b[field] || ""), "vi", {numeric:true, sensitivity:"base"});
      return comparison * (direction === "desc" ? -1 : 1) || String(a.title).localeCompare(String(b.title), "vi");
    });
  }
  function availableTemplates() { return state.customTemplates ?? Object.entries(caseTemplates).map(([name,fields]) => ({id:name,name,category:name,fields})); }
  function saveConfiguration() {
    save();
    const now = new Date().toISOString();
    syncItem("upsertNote", {id:"itcn-settings-v1",title:"Thiết lập ứng dụng",category:"",noteName:"",content:"",commands:"",result:"",favorite:false,deleted:true,createdAt:now,updatedAt:now,attachments:[],kind:"configuration",configuration:{categories:state.categories,categoryIcons:state.categoryIcons,templates:state.customTemplates}});
  }
  const categoryIconChoices = {windows:"Windows",printer:"Máy in",network:"Mạng",computer:"Máy tính",shield:"Bảo mật",mail:"Email",software:"Phần mềm",database:"Cơ sở dữ liệu",folder:"Thư mục"};
  Object.assign(iconPaths, {
    network:'<circle cx="12" cy="5" r="3"/><path d="M12 8v5M4 13h16M4 13v4M20 13v4"/><rect x="1" y="17" width="6" height="5"/><rect x="17" y="17" width="6" height="5"/>',
    computer:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M7 21h10"/>',
    shield:'<path d="m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6z"/>',
    mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 5 10 8L22 5"/>',
    software:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m10 8-4 4 4 4m4-8 4 4-4 4"/>',
    database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/>'
  });
  function categoryIcon(name) { return state.categoryIcons[name] || (name === "Windows" ? "windows" : name === "Máy in" ? "printer" : "folder"); }
  function setupPage() {
    return `<div class="page">${topHeading("Thiết lập", "Quản lý danh mục và các mẫu ghi nhận sự cố")}<section class="setup-section"><div class="setup-heading"><h2>Danh mục</h2><button class="button primary" data-action="new-category">Thêm danh mục</button></div><div class="categories-grid">${state.categories.map((name,index) => `<article class="category-card"><span class="category-color" style="background:${categoryColors[index % categoryColors.length]}">${icon(categoryIcon(name))}</span><div class="category-info"><strong>${esc(name)}</strong><small>${activeCases().filter(item => item.category === name).length} case</small></div><button class="button small" data-edit-category-new="${esc(name)}">Chỉnh sửa</button><button class="button small danger" data-delete-category="${esc(name)}" aria-label="Xóa danh mục ${esc(name)}">Xóa</button></article>`).join("")}</div></section><section class="setup-section"><div class="setup-heading"><h2>Mẫu case</h2><button class="button primary" data-action="new-template">Thêm mẫu case</button></div><div class="template-grid">${availableTemplates().map(template => `<article class="settings-card"><h3>${esc(template.name)}</h3><span class="tag">${esc(template.category)}</span><p class="template-preview">${esc(template.fields.symptoms || template.fields.resolution || "Chưa có nội dung")}</p><button class="button" data-edit-template="${esc(template.id)}">Chỉnh sửa</button> <button class="button danger" data-delete-template="${esc(template.id)}">Xóa</button></article>`).join("") || '<p>Chưa có mẫu case. Bấm Thêm mẫu case để tạo.</p>'}</div></section></div>`;
  }
  function settingsEditor() {
    const editor = state.editor;
    const template = editor.type === "template" ? availableTemplates().find(item => item.id === editor.id) : null;
    const fields = template?.fields || {};
    const input = (id,label,value="",multiline=false) => `<div class="field"><label for="${id}">${label}</label>${multiline ? `<textarea id="${id}">${esc(value)}</textarea>` : `<input id="${id}" required value="${esc(value)}" />`}</div>`;
    const content = editor.type === "category" ? `${input("config-name","Tên danh mục",editor.name || "")}<fieldset class="icon-picker"><legend>Chọn icon</legend>${Object.entries(categoryIconChoices).map(([key,label]) => `<label><input type="radio" name="category-icon" value="${key}" ${categoryIcon(editor.name) === key ? "checked" : ""}/>${icon(key)} ${label}</label>`).join("")}</fieldset>` : `${input("config-name","Tên mẫu case",template?.name)}<div class="field"><label for="config-category">Danh mục</label><select id="config-category" class="select">${state.categories.map(name => `<option ${name === template?.category ? "selected" : ""}>${esc(name)}</option>`).join("")}</select></div>${[["device","Thiết bị / Phần mềm"],["os","Hệ điều hành"],["symptoms","Triệu chứng"],["cause","Nguyên nhân"],["resolution","Các bước xử lý"],["commands","Lệnh CMD / PowerShell"],["result","Kết quả / Ghi chú"]].map(([key,label]) => input(`template-${key}`,label,fields[key] || "",true)).join("")}`;
    return `<div class="config-overlay"><section role="dialog" aria-modal="true" aria-labelledby="config-heading" class="config-dialog"><h2 id="config-heading">${editor.type === "category" ? "Danh mục" : "Mẫu case"}</h2><form id="configuration-form">${content}<div class="form-footer"><button type="button" class="button" data-action="close-config">Hủy</button><button class="button primary" type="submit">Lưu</button></div></form></section></div>`;
  }
  function safeReference(value) { try {const url = new URL(value); return ["https:","http:"].includes(url.protocol) ? url.href : "";} catch {return "";} }
  function decorateNewFeatures() {
    const key = state.view === "cases" ? "cases" : state.view === "notes" ? (state.knowledgeMode ? "knowledge" : "notes") : null;
    if (key) {
      document.querySelector('[data-filter="time"]')?.remove();
      document.querySelector('.filters')?.insertAdjacentHTML('beforeend', `<select class="select" aria-label="Sắp xếp danh sách" data-sort-key="${key}">${Object.entries(sortLabels).map(([value,label]) => `<option value="${value}" ${(state.sortOrders[key] || "created-desc") === value ? "selected" : ""}>${label}</option>`).join("")}</select>`);
    }
    if (state.view === "form" && !document.getElementById("reference-url")) {
      document.querySelector('#case-form #result')?.closest('.form-section')?.insertAdjacentHTML('afterend', `<div class="field full reference-url-field"><label for="reference-url">URL trang web tham khảo <span class="optional">(tùy chọn)</span></label><input id="reference-url" type="url" value="${esc(getCase(state.editingId)?.referenceUrl || "")}" placeholder="https://..." /><small>Chỉ hiển thị ở chi tiết khi đã nhập URL.</small></div>`);
    }
    if (state.view === "note-form" && !document.getElementById("reference-url")) {
      document.querySelector('#note-content')?.closest('.field')?.insertAdjacentHTML('afterend', `<div class="field full reference-url-field"><label for="reference-url">URL trang web tham khảo <span class="optional">(tùy chọn)</span></label><input id="reference-url" type="url" value="${esc(getNote(state.noteEditingId)?.referenceUrl || "")}" placeholder="https://..." /><small>Chỉ hiển thị ở chi tiết khi đã nhập URL.</small></div>`);
    }
    document.querySelectorAll('[data-select-case]').forEach(card => {const item = getCase(card.dataset.selectCase); const svg = card.querySelector('.case-card-title > svg'); if(item && svg) svg.outerHTML = icon(categoryIcon(item.category),17);});
  }
  function rememberItem(type, id) { const items = recentItems().filter(item => item.id !== id); items.unshift({type,id,viewedAt:new Date().toISOString()}); localStorage.setItem("itcn-recent", JSON.stringify(items.slice(0,12))); }
  function legacyRelatedMarkup(item) {
    const all = [...state.cases, ...state.notes].filter(entry => !entry.deleted && entry.kind !== "message" && entry.id !== item.id);
    return `<section class="related-panel"><h3>Nội dung liên quan</h3>${(item.linkedIds || []).map(id => all.find(entry => entry.id === id)).filter(Boolean).map(entry => `<button class="button" data-open-related="${esc(entry.id)}">${esc(entry.title)}</button>`).join("") || '<p>Chưa có liên kết.</p>'}<button class="button small" data-action="manage-links">Chỉnh liên kết</button><div class="link-editor" hidden>${all.map(entry => `<label><input type="checkbox" data-link-id="${esc(entry.id)}" ${(item.linkedIds || []).includes(entry.id) ? "checked" : ""} /> ${esc(entry.title)}</label>`).join("")}<button class="button primary" data-action="save-links">Lưu liên kết</button></div></section>`;
  }
  function activeRelatedEntries(item) { return [...state.cases, ...state.notes].filter(entry => !entry.deleted && entry.kind !== "message" && entry.id !== item.id); }
  function validLinkedIds(item, entries = activeRelatedEntries(item)) { const available = new Set(entries.map(entry => entry.id)); return [...new Set(item.linkedIds || [])].filter(id => available.has(id)); }
  function filterRelatedOptions(value = "") {
    const term = normalizeSearch(value.trim());
    document.querySelectorAll("[data-related-option]").forEach(option => {
      const selected = Boolean(option.querySelector("[data-link-id]")?.checked);
      const visible = term ? option.dataset.search.includes(term) : selected;
      option.hidden = !visible;
      option.style.display = visible ? "flex" : "none";
    });
  }
  function legacyRelatedMarkupV2(item) {
    const all = activeRelatedEntries(item);
    const linkedIds = validLinkedIds(item, all);
    const linked = linkedIds.map(id => all.find(entry => entry.id === id)).filter(Boolean);
    const options = all.map(entry => {
      const selected = linkedIds.includes(entry.id);
      const searchText = normalizeSearch(`${entry.title} ${entry.category} ${entry.noteName || ""} ${richTextToPlain(entry.content)} ${(entry.tags || []).join(" ")}`);
      return `<label class="related-option" data-related-option data-search="${esc(searchText)}" style="display:${selected ? "flex" : "none"}"><input type="checkbox" data-link-id="${esc(entry.id)}" ${selected ? "checked" : ""} /> <span><strong>${esc(entry.title)}</strong><small>${esc(entry.category)}${entry.noteName ? ` · ${esc(entry.noteName)}` : ""}${entry.kind === "knowledge" ? " · Kiến thức" : ""}${entry.tags?.length ? ` · ${esc(entry.tags.join(", "))}` : ""}</small></span></label>`;
    }).join("");
    return `<section class="related-panel"><div class="related-heading"><h3>Nội dung liên quan</h3><span class="subtle">${linked.length} topic</span></div><div class="related-current">${linked.map(entry => `<button class="button" data-open-related="${esc(entry.id)}">${esc(entry.title)}</button>`).join("") || '<p>Chưa có liên kết.</p>'}</div><button class="button small" data-action="manage-links">Chọn nội dung liên quan</button><div class="link-editor" hidden><label class="search-input related-search-input">${icon("search", 16)}<input id="related-search" type="search" placeholder="Tìm topic theo tên hoặc danh mục..." aria-label="Tìm topic liên quan" /></label><div class="related-options">${options || '<p class="subtle">Chưa có topic khác để liên kết.</p>'}</div><button class="button primary" data-action="save-links">Lưu liên kết</button></div></section>`;
  }
  function relatedMarkup(item, editable = false) {
    const all = activeRelatedEntries(item);
    const linkedIds = validLinkedIds(item, all);
    const linked = linkedIds.map(id => all.find(entry => entry.id === id)).filter(Boolean);
    if (!editable && !linked.length) return "";
    const options = all.map(entry => {
      const selected = linkedIds.includes(entry.id);
      const searchText = normalizeSearch(`${entry.title} ${entry.category} ${entry.noteName || ""} ${richTextToPlain(entry.content)} ${(entry.tags || []).join(" ")}`);
      return `<label class="related-option" data-related-option data-search="${esc(searchText)}" style="display:${selected ? "flex" : "none"}"><input type="checkbox" data-link-id="${esc(entry.id)}" ${selected ? "checked" : ""} /> <span><strong>${esc(entry.title)}</strong><small>${esc(entry.category)}${entry.noteName ? ` · ${esc(entry.noteName)}` : ""}${entry.kind === "knowledge" ? " · Kiến thức" : ""}${entry.tags?.length ? ` · ${esc(entry.tags.join(", "))}` : ""}</small></span></label>`;
    }).join("");
    if (!editable) return `<section class="related-panel"><div class="related-heading"><h3>Nội dung liên quan</h3><span class="subtle">${linked.length} topic</span></div><div class="related-current">${linked.map(entry => `<button class="button" data-open-related="${esc(entry.id)}">${esc(entry.title)}</button>`).join("")}</div></section>`;
    return `<section id="form-related-panel" class="related-panel form-related-panel"><div class="related-heading"><h3>Nội dung liên quan</h3><span class="subtle">${linked.length} topic đã chọn</span></div><p class="field-help">Nhập từ khóa để tìm và chọn Case, ghi chú hoặc kiến thức liên quan.</p><label class="search-input related-search-input">${icon("search", 16)}<input id="related-search" type="search" placeholder="Tìm theo tên, nội dung, danh mục hoặc tag..." aria-label="Tìm topic liên quan" /></label><div class="related-options">${options || '<p class="subtle">Chưa có topic khác để liên kết.</p>'}</div></section>`;
  }
  function render() {
    captureFormDraft();
    if (state.view === "knowledge") { state.knowledgeMode = true; state.view = "notes"; }
    if (state.view === "note-detail") state.knowledgeMode = getNote()?.kind === "knowledge";
    document.documentElement.dataset.theme = state.theme;
    const page = state.view === "form" ? formPage() : state.view === "detail" ? caseDetailPage() : state.view === "note-form" ? noteFormPage() : state.view === "note-detail" ? noteDetailPage() : state.view === "notes" ? notesPage() : state.view === "favorites" ? favoritesPage() : state.view === "search" ? searchPage() : state.view === "categories" ? setupPage() : state.view === "settings" ? settingsPage() : casesPage();
    document.querySelector("#app").innerHTML = `${renderSidebar()}<main class="main">${renderWorkspaceHeader()}${renderResumeWork()}${state.view === "search" ? unifiedSearchPage() : page}</main>${imageLightbox()}${cloudinaryPopup()}${quickCaptureMarkup()}`;
    document.querySelectorAll(".code-block").forEach(node => { const value = node.querySelector("[data-copy-code]")?.dataset.copyCode; if (value) node.outerHTML = commandPanel(value); });
    document.querySelectorAll('#note-detail-panel .detail-actions [data-action="toggle-note-favorite"]').forEach(node => node.remove());
    const stepOccurrences = new Map();
    document.querySelectorAll(".steps li").forEach(node => {
      const rawText = node.textContent;
      const text = rawText.replace(/^\s*\d+[.)\s-]+/, "");
      const content = text === rawText ? node.innerHTML : esc(text);
      const occurrence = stepOccurrences.get(text.trim()) || 0;
      stepOccurrences.set(text.trim(), occurrence + 1);
      const key = JSON.stringify([text.trim(), occurrence]);
      const progress = getCase()?.stepProgress || {};
      const checked = Object.hasOwn(progress, key) ? progress[key] === true : occurrence === 0 && progress[text.trim()] === true;
      node.innerHTML = `<label><input type="checkbox" data-step-key="${esc(key)}" ${checked ? "checked" : ""} /> <span>${content}</span></label>`;
    });
    decorateWorkspace();
    decorateNewFeatures();
    decorateFormRelatedEditor();
    decorateNoteTags();
    decorateTopicColorPicker();
    decorateRichEditors();
    decorateCloudinaryButtons();
    restoreFormDraft();
    decorateCompactLayout();
    decorateWorkspaceUi();
    restoreFormDraft();
    decorateDetailWorkflows();
    if (state.editor) document.querySelector('main').insertAdjacentHTML('beforeend', settingsEditor());
  }
  function messagesPage() {
    const all = state.notes.filter(item => item.kind === "message" && !item.deleted);
    const query = normalizeSearch(state.messageSearch || "").trim();
    const items = all.filter(item => (!state.messageGroupFilter || item.messageGroup === state.messageGroupFilter) && (!query || normalizeSearch(`${item.title} ${richTextToPlain(item.content)} ${item.messageGroup || ""}`).includes(query)));
    items.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || new Date(b.updatedAt) - new Date(a.updatedAt));
    const groups = [...new Set(all.map(item => item.messageGroup).filter(Boolean))].sort((a, b) => a.localeCompare(b, "vi"));
    const editing = state.messageEditor;
    const popup = all.find(item => item.id === state.messagePopupId);
    const copyItem = all.find(item => item.id === state.messageCopyId);
    return `<section class="messages-page" aria-label="Lời nhắn">
      <div class="messages-toolbar"><span>${items.length}${items.length !== all.length ? ` / ${all.length}` : ""} sổ note</span><button class="button primary" data-message-action="new">${icon("plus",16)} Thêm sổ note</button></div>
      <div class="message-filters">
        <label class="search-input">${icon("search",16)}<input id="message-search" type="search" aria-label="Tìm lời nhắn" placeholder="Tìm tiêu đề, nội dung lời nhắn..." value="${esc(state.messageSearch || "")}" /></label>
        <select id="message-group-filter" class="select" aria-label="Lọc nhóm lời nhắn"><option value="">Tất cả nhóm</option>${groups.map(group => `<option value="${esc(group)}" ${state.messageGroupFilter === group ? "selected" : ""}>${esc(group)}</option>`).join("")}</select>
        <div class="message-layout" role="group" aria-label="Cách hiển thị lời nhắn"><button class="button small" data-message-layout="cards" aria-pressed="${state.messageLayout !== "list"}">${icon("grid",15)} Thẻ</button><button class="button small" data-message-layout="list" aria-pressed="${state.messageLayout === "list"}">${icon("book",15)} Danh sách</button></div>
      </div>
      ${editing ? `<form id="message-form" class="panel message-form">
        <div class="field"><label for="message-title">Tiêu đề *</label><input class="input" id="message-title" required maxlength="200" value="${esc(editing.title)}" /></div>
        <div class="field"><label for="message-group">Nhóm lời nhắn</label><input id="message-group" list="message-groups" maxlength="80" placeholder="Ví dụ: Bảo trì, Tiếp nhận hỗ trợ" value="${esc(editing.messageGroup || "")}" /><datalist id="message-groups">${groups.map(group => `<option value="${esc(group)}"></option>`).join("")}</datalist></div>
        <div class="field message-content-field">${richEditor("message-content", "Nội dung lời nhắn (không bắt buộc)", editing.content, "Nhập nội dung lời nhắn...")}<p class="field-help">Dùng {Tên người nhận}, {Thiết bị}, {Thời gian} hoặc {Tên trường} để điền nhanh trước khi sao chép.</p></div>
        <div class="message-actions"><button class="button" type="button" data-message-action="cancel">Hủy</button><button class="button primary" type="submit">Lưu sổ note</button></div>
      </form>` : ""}
      <div class="notebook-grid ${state.messageLayout === "list" ? "notebook-list" : ""}">${items.map(item => `<article class="notebook">
        <button class="notebook-pin button small ${item.pinned ? "is-pinned" : ""}" data-message-action="pin" data-message-id="${esc(item.id)}" aria-label="${item.pinned ? "Bỏ ghim" : "Ghim"} ${esc(item.title)}" aria-pressed="${Boolean(item.pinned)}" title="${item.pinned ? "Bỏ ghim" : "Ghim lên đầu"}">${icon("star",15)}</button>
        <button class="notebook-cover" data-message-action="open" data-message-id="${esc(item.id)}" title="${esc(item.title)}"><span class="notebook-label">${esc(item.messageGroup || "LỜI NHẮN")}</span><strong>${esc(item.title)}</strong>${item.content ? `<span class="notebook-excerpt">${esc(richTextToPlain(item.content))}</span>` : ""}<small>${formatDate(item.updatedAt)} · <span data-item-sync="${esc(item.id)}">${esc(getItemSyncStatus(item))}</span></small></button>
        <div class="message-actions"><button class="button small" data-message-action="edit" data-message-id="${esc(item.id)}">${icon("edit",14)} Sửa</button><button class="button small" data-message-action="copy" data-message-id="${esc(item.id)}">${icon("copy",14)} Sao chép</button><button class="button small danger" data-message-action="delete" data-message-id="${esc(item.id)}">${icon("trash",14)} Xóa</button></div>
      </article>`).join("") || `<div class="empty"><p>${all.length ? "Không tìm thấy lời nhắn phù hợp. Thử từ khóa hoặc nhóm khác." : "Chưa có lời nhắn. Tạo sổ note đầu tiên để ghi nhớ nhanh."}</p></div>`}</div>
      ${popup ? `<div class="message-modal" role="dialog" aria-modal="true" aria-labelledby="message-modal-title"><div class="message-dialog" role="document"><button type="button" class="message-modal-close" aria-label="Đóng lời nhắn" data-message-popup-close>×</button><p class="notebook-label">${esc(popup.messageGroup || "LỜI NHẮN")}</p><h2 id="message-modal-title">${esc(popup.title)}</h2><div class="message-modal-content">${popup.content ? richDisplay(popup.content) : '<p class="subtle">Lời nhắn này chưa có nội dung.</p>'}</div><small class="message-modal-date">Cập nhật ${formatDateTime(popup.updatedAt)}</small></div></div>` : ""}
      ${copyItem ? messageTemplateDialog(copyItem) : ""}
    </section>`;
  }
  function messageVariableNames(content) {
    return [...new Set([...richTextToPlain(content || "").matchAll(/\{([^{}\n]{1,80})\}/g)].map(match => match[1]))];
  }
  function messageVariableValue(name) {
    return Object.hasOwn(state.messageVariables, name) ? String(state.messageVariables[name]) : "";
  }
  function filledMessageContent(item) {
    return richTextToPlain(item.content || "").replace(/\{([^{}\n]{1,80})\}/g, (placeholder, name) => messageVariableValue(name).trim() || placeholder);
  }
  function messageTemplateDialog(item) {
    return `<div class="message-modal message-template-modal" role="dialog" aria-modal="true" aria-labelledby="message-template-title" data-message-template-backdrop>
      <form id="message-template-form" class="message-dialog">
        <button type="button" class="message-modal-close" data-message-template-close aria-label="Đóng mẫu lời nhắn">×</button>
        <h2 id="message-template-title">Điền mẫu lời nhắn</h2><p>${esc(item.title)}</p>
        <div class="message-variable-fields">${messageVariableNames(item.content).map((name, index) => `<div class="field"><label for="message-variable-${index}">${esc(name)}</label><input id="message-variable-${index}" data-message-variable="${esc(name)}" value="${esc(messageVariableValue(name))}" required maxlength="500" /></div>`).join("")}</div>
        <h3>Xem trước nội dung</h3><pre class="message-template-preview">${esc(filledMessageContent(item))}</pre>
        <div class="message-actions"><button type="button" class="button" data-message-template-close>Hủy</button><button type="submit" class="button primary">${icon("copy",15)} Sao chép nội dung</button></div>
      </form>
    </div>`;
  }
  async function copyMessageContent(item, fillVariables = false) {
    const content = richTextToPlain(item?.content || "");
    if (!content) { toast("Lời nhắn chưa có nội dung.", "error"); return; }
    if (messageVariableNames(item.content).length && !fillVariables) {
      if (document.getElementById("message-form")) autoCaptureDraft();
      state.messageCopyId = item.id; state.messageVariables = {}; render();
      document.querySelector("[data-message-variable]")?.focus(); return;
    }
    const text = fillVariables ? filledMessageContent(item) : content;
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
      else {
        const helper = document.createElement("textarea");
        helper.value = text; helper.setAttribute("readonly", ""); helper.style.position = "fixed"; helper.style.opacity = "0";
        document.body.appendChild(helper); helper.select();
        const copied = document.execCommand("copy"); helper.remove();
        if (!copied) throw new Error("Không thể truy cập bảng nhớ tạm");
      }
      if (fillVariables) { state.messageCopyId = null; render(); }
      toast("Đã sao chép nội dung lời nhắn.");
    } catch { toast("Không thể sao chép nội dung lời nhắn.", "error"); }
  }
  document.addEventListener("input", event => {
    if (event.target.id === "message-search") {
      if (document.getElementById("message-form")) autoCaptureDraft();
      state.messageSearch = event.target.value; render();
      const search = document.getElementById("message-search"); search?.focus(); search?.setSelectionRange(search.value.length, search.value.length);
    }
    if (event.target.matches("[data-message-variable]")) {
      state.messageVariables = {...state.messageVariables, [event.target.dataset.messageVariable]:event.target.value};
      const item = state.notes.find(entry => entry.id === state.messageCopyId);
      if (item) document.querySelector(".message-template-preview").textContent = filledMessageContent(item);
    }
  });
  document.addEventListener("change", event => {
    if (event.target.id !== "message-group-filter") return;
    if (document.getElementById("message-form")) autoCaptureDraft();
    state.messageGroupFilter = event.target.value; render();
  });
  document.addEventListener("click", event => {
    const layout = event.target.closest("[data-message-layout]");
    if (layout) {
      if (document.getElementById("message-form")) autoCaptureDraft();
      state.messageLayout = layout.dataset.messageLayout; save(); render();
    }
    if (event.target.closest("[data-message-template-close]") || event.target.matches("[data-message-template-backdrop]")) { state.messageCopyId = null; render(); }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && state.messageCopyId) { state.messageCopyId = null; render(); }
  });
  document.addEventListener("submit", event => {
    if (event.target.id !== "message-template-form") return;
    event.preventDefault();
    const item = state.notes.find(entry => entry.id === state.messageCopyId);
    if (!item) return;
    if (messageVariableNames(item.content).some(name => !messageVariableValue(name).trim())) { toast("Vui lòng điền đầy đủ các trường của mẫu.", "error"); return; }
    copyMessageContent(item, true);
  });
  function decorateCompactLayout() {
    state.reviewObserver?.disconnect();
    if (state.view === "messages") document.querySelector("main .page").outerHTML = messagesPage();
    const heading = document.querySelector(".page-heading");
    if (heading) {
      const actions = heading.querySelector(".heading-actions");
      if (actions?.children.length) {
        actions.classList.add("compact-page-actions");
        document.querySelector(".utility-actions").append(actions);
      }
      heading.remove();
    }
    const grid = document.querySelector(".workspace-grid");
    const detail = grid?.querySelector("#case-detail-panel, #note-detail-panel");
    if (!detail) return;
    const key = state.view === "notes" ? (state.knowledgeMode ? "knowledge" : "notes") : "cases";
    let collapsed = false;
    try { collapsed = localStorage.getItem(`itcn-panel-${key}`) === "closed"; } catch {}
    grid.classList.add("collapsible-workspace");
    grid.classList.toggle("review-collapsed", collapsed);
    const toggle = document.createElement("button");
    toggle.className = "review-toggle";
    toggle.type = "button";
    toggle.dataset.reviewKey = key;
    toggle.setAttribute("aria-controls", detail.id);
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.setAttribute("aria-label", collapsed ? "Mở panel chi tiết" : "Thu gọn panel chi tiết");
    toggle.innerHTML = collapsed ? "‹" : "›";
    grid.append(toggle);
    const positionToggle = () => {
      if (collapsed || window.matchMedia("(max-width:820px)").matches) { toggle.style.left = ""; return; }
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      toggle.style.left = `${detail.getBoundingClientRect().left - grid.getBoundingClientRect().left - gap / 2 - toggle.offsetWidth / 2}px`;
    };
    state.reviewObserver = new ResizeObserver(positionToggle);
    state.reviewObserver.observe(grid);
    positionToggle();
    if (collapsed) detail.setAttribute("inert", "");
    // Keep creation available while the review is collapsed, including on phones.
    if (collapsed) {
      const add = detail.querySelector('[data-action="add-case"], [data-action="add-note"]');
      if (add) { const copy = add.cloneNode(true); copy.classList.add("collapsed-add"); grid.querySelector(".list-panel").prepend(copy); }
    }
  }
  function renderWorkspaceHeader() {
    const search = state.view === "search"
      ? `<span class="workspace-search-title">${icon("search",18)} Tìm kiếm chung <kbd>Ctrl K</kbd></span>`
      : `<label class="workspace-search">${icon("search",18)}<input id="workspace-search" type="search" aria-label="Tìm toàn bộ nội dung" placeholder="Tìm case, kiến thức, lời nhắn..." /><kbd>Ctrl K</kbd></label>`;
    return `<header class="utility-bar workspace-header">${search}<div class="utility-actions"><div class="sync-status" role="status" data-state="${getSyncState()}"><span class="sync-label">${esc(cloudState.status)}</span><button type="button" class="button small" data-action="retry-sync" aria-label="Thử đồng bộ lại">${icon("refresh",14)}</button></div><button type="button" class="button" data-ui-action="quick-case">${icon("plus",15)} Ghi nhanh</button></div></header>`;
  }

  function renderResumeWork() {
    if (!["cases","notes","favorites"].includes(state.view)) return "";
    const drafts = getDrafts();
    const draftCard = draft => `<article class="resume-card"><span class="resume-icon">${icon("edit",20)}</span><div><small>Bản nháp</small><strong>${esc(draft.title || "Nội dung chưa đặt tên")}</strong><span class="subtle">${formatDateTime(draft.updatedAt)}</span></div><button type="button" class="button small" data-ui-action="resume-draft" data-draft-id="${esc(draft.id)}">Tiếp tục</button><button type="button" class="icon-button" data-ui-action="discard-draft" data-draft-id="${esc(draft.id)}" aria-label="Xóa bản nháp ${esc(draft.title || "chưa đặt tên")}">${icon("trash",14)}</button></article>`;
    const pending = activeCases().find(item => item.status === "Đang xác minh");
    const pendingCard = pending ? `<article class="resume-card"><span class="resume-icon">${icon("refresh",20)}</span><div><small>Đang xác minh</small><strong>${esc(pending.title)}</strong></div><button type="button" class="button small" data-open-related="${esc(pending.id)}">Mở case</button></article>` : "";
    if (!drafts.length && !pending) return "";
    return `<section class="resume-work" aria-label="Tiếp tục công việc">${drafts.slice(0,1).map(draftCard).join("")}${pendingCard}${drafts.length > 1 ? `<details class="remaining-drafts"><summary>${drafts.length - 1} bản nháp khác</summary>${drafts.slice(1).map(draftCard).join("")}</details>` : ""}</section>`;
  }

  function quickCaptureMarkup() {
    if (!state.quickCapture) return "";
    return `<div class="quick-modal" role="dialog" aria-modal="true" aria-labelledby="quick-case-title"><section class="quick-dialog"><div class="dialog-heading"><h2 id="quick-case-title">Ghi nhanh sự cố</h2><button type="button" class="icon-button" data-ui-action="close-quick" aria-label="Đóng ghi nhanh">×</button></div><form id="quick-case-form"><div class="field"><label for="quick-title">Tiêu đề *</label><input id="quick-title" required maxlength="200" placeholder="Ví dụ: Outlook không gửi được email" /></div><div class="field"><label for="quick-category">Danh mục</label><select id="quick-category" class="select">${[...new Set([...state.categories,"Khác"])].map(name => `<option>${esc(name)}</option>`).join("")}</select></div><div class="field"><label for="quick-description">Mô tả sự cố</label><textarea id="quick-description" rows="4" placeholder="Ghi lại triệu chứng và những gì đã thử..."></textarea></div><div class="quick-attachments"><label class="button small" for="quick-attachment-input">${icon("image",15)} Đính kèm ảnh</label><input type="file" id="quick-attachment-input" accept="image/*" multiple class="sr-only" /><small>Dán ảnh chụp màn hình bằng Ctrl + V.</small>${attachmentsMarkup(state.pendingAttachments || [],"attachments",true)}</div><div class="draft-save-status" role="status">Bản nháp được lưu trên máy khi nhập.</div><div class="form-footer"><button type="button" class="button" data-ui-action="close-quick">Để sau</button><button type="submit" class="button primary">Lưu case</button></div></form></section></div>`;
  }

  function decorateWorkspaceUi() {
    const compact = state.listDensity === "compact";
    document.querySelectorAll(".list-panel").forEach(panel => {
      panel.classList.toggle("is-compact",compact);
      const results = panel.querySelector(".result-count");
      if (results) results.insertAdjacentHTML("beforeend", `<button type="button" class="button small density-toggle" data-ui-action="density" aria-pressed="${compact}">${compact ? "Xem thoáng" : "Danh sách gọn"}</button>`);
      const filters = panel.querySelector(".filters");
      if (filters) {
        filters.classList.toggle("filters-open",Boolean(state.filtersOpen));
        filters.id = panel.classList.contains("note-list-panel") ? "note-filters" : "case-filters";
        filters.insertAdjacentHTML("beforebegin",`<button type="button" class="button small mobile-filter-toggle" data-ui-action="filters" aria-controls="${filters.id}" aria-expanded="${Boolean(state.filtersOpen)}">${icon("settings",14)} Bộ lọc</button>`);
      }
    });
    document.querySelectorAll(".case-card-title > span:not(.star):not(.verified-badge)").forEach(title => title.title = title.textContent);
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-ui-action]");
    if (!button) return;
    const action = button.dataset.uiAction;
    if (action === "more") { state.moreOpen = !state.moreOpen; render(); }
    if (action === "open-search") { state.view = "search"; state.moreOpen = false; render(); focusSearch("global-search"); }
    if (action === "density") { state.listDensity = state.listDensity === "compact" ? "comfortable" : "compact"; save(); render(); }
    if (action === "filters") { state.filtersOpen = !state.filtersOpen; render(); }
    if (action === "resume-draft") resumeDraft(button.dataset.draftId);
    if (action === "discard-draft" && confirm("Xóa bản nháp này?")) { discardDraft(button.dataset.draftId); render(); }
    if (action === "quick-case") {
      autoCaptureDraft();
      state.activeDraftId = null;
      state.view = "cases";
      state.messageEditor = null;
      state.editingId = null;
      state.noteEditingId = null;
      state.quickCapture = {};
      state.pendingAttachments = [];
      state.pendingAttachmentsReady = true;
      state.formDraft = null;
      render();
      document.getElementById("quick-title")?.focus();
    }
    if (action === "close-quick") { autoCaptureDraft(); state.quickCapture = null; state.formDraft = null; render(); }
  });
  document.addEventListener("click", event => {
    if (event.target.closest("[data-view]")) state.moreOpen = false;
  },true);
  document.addEventListener("input", event => {
    if (event.target.id !== "workspace-search") return;
    state.search = event.target.value;
    state.view = "search";
    render();
    focusSearch("global-search");
  });
  document.addEventListener("submit", event => {
    if (event.target.id !== "quick-case-form") return;
    event.preventDefault();
    const title = document.getElementById("quick-title").value.trim();
    if (!title) return;
    const now = new Date().toISOString();
    const item = {id:uid(),title,category:document.getElementById("quick-category").value,status:"Đang xác minh",symptoms:document.getElementById("quick-description").value.trim(),cause:"",resolution:"",commands:"",result:"",device:"",os:"",tags:[],favorite:false,deleted:false,attachments:[...(state.pendingAttachments || [])],createdAt:now,updatedAt:now};
    state.cases.unshift(item);
    state.selectedId = item.id;
    if (!state.categories.includes(item.category)) {
      state.categories.push(item.category);
      syncItem("upsertCategory",{name:item.category});
    }
    if (save()) clearActiveDraft();
    state.quickCapture = null;
    state.pendingAttachments = [];
    state.pendingAttachmentsReady = false;
    state.view = "cases";
    save();
    syncItem("upsertCase",item);
    render();
    toast("Đã lưu case. Bạn có thể hoàn thiện cách xử lý sau.");
  });
  document.addEventListener("change", event => {
    if (event.target.id === "quick-attachment-input") readAttachments(event.target.files);
  });
  document.addEventListener("paste", event => {
    if (!event.target.closest("#case-form,#note-form,#quick-case-form")) return;
    const images = [...(event.clipboardData?.items || [])].filter(item => item.kind === "file" && item.type.startsWith("image/")).map(item => item.getAsFile()).filter(Boolean);
    if (images.length) { event.preventDefault(); readAttachments(images); }
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (state.quickCapture) { autoCaptureDraft(); state.quickCapture = null; state.formDraft = null; render(); }
    else if (state.moreOpen) { state.moreOpen = false; render(); }
  });

  function decorateWorkspace() {
    if (state.knowledgeMode && ["notes","note-form","note-detail"].includes(state.view)) {
      document.querySelectorAll('.nav-button').forEach(node => node.classList.toggle("active", node.dataset.view === "knowledge"));
      const walker = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT); let node;
      while ((node = walker.nextNode())) if (!node.parentElement.closest('textarea,code,pre,.case-card-summary,.detail-section p,h2')) node.textContent = node.textContent.replace(/ghi chú/g,"kiến thức").replace(/Ghi chú/g,"Kiến thức");
      ["note-commands","note-result"].forEach(id => document.getElementById(id)?.closest('.field')?.remove());
      const result = document.querySelector('.note-result-panel'); if(result) { result.innerHTML = `<h3>Hình ảnh / Tệp đính kèm</h3>${attachmentsMarkup(getNote()?.attachments || [])}`; }
      document.querySelector('.note-command-section')?.remove();
    }
    const form = document.querySelector('#case-form');
    if (form) form.insertAdjacentHTML('afterbegin', `<div class="template-picker"><label>Mẫu case theo danh mục <select id="case-template" class="select"><option value="">Chọn mẫu...</option>${availableTemplates().map(template => `<option value="${esc(template.id)}">${esc(template.name)} · ${esc(template.category)}</option>`).join("")}</select></label><button type="button" class="button" data-action="apply-template">Áp dụng mẫu</button><small>Áp dụng sẽ thay các trường có nội dung trong mẫu sau khi xác nhận.</small></div>`);
    const detail = document.querySelector('#case-detail-panel:not(.empty), #note-detail-panel:not(.empty)');
    document.querySelectorAll('[data-select-case],[data-select-note]').forEach(card => {
      const item = card.dataset.selectCase ? getCase(card.dataset.selectCase) : getNote(card.dataset.selectNote);
      if (item?.verifiedAt && card.dataset.selectCase) card.querySelector('.favorite-toggle')?.insertAdjacentHTML('beforebegin', '<span class="tag green verified-badge">✓ Đã kiểm chứng</span>');
    });
    if (detail) {
      const item = detail.id === "case-detail-panel" ? getCase() : getNote();
      const url = safeReference(item?.referenceUrl);
      if (url && !detail.querySelector('.reference-panel')) {
        const anchor = detail.querySelector('.note-content-panel') || detail.querySelector('.detail-section.result') || detail.querySelector('.info-grid') || detail.querySelector('.detail-top');
        anchor?.insertAdjacentHTML('afterend', `<section class="reference-panel"><h3>Trang web tham khảo</h3><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url)} · Mở tab mới</a><button class="button" data-action="embed-reference" data-url="${esc(url)}">Xem trang nhúng</button><p>Một số website chặn nhúng. Nếu khung trống hoặc báo lỗi, hãy dùng Mở tab mới.</p><div id="reference-frame"></div></section>`);
      }
      detail.insertAdjacentHTML('beforeend', relatedMarkup(item));
      if (detail.id === "case-detail-panel") detail.insertAdjacentHTML('beforeend', `<div class="verification"><span>${item.verifiedAt ? `✓ Đã kiểm chứng · ${formatDateTime(item.verifiedAt)}` : 'Chưa kiểm chứng'}</span><button class="button small" data-action="verify-item">${item.verifiedAt ? 'Bỏ kiểm chứng' : 'Đánh dấu đã kiểm chứng'}</button></div>`);
    }
    if (["cases","notes"].includes(state.view)) {
      const recent = recentItems().map(ref => ({...ref,item:[...state.cases,...state.notes].find(item => item.id === ref.id && !item.deleted)})).filter(ref => ref.item);
      document.querySelector('.page')?.insertAdjacentHTML('beforeend', `<section class="recent-panel"><h2>Đã xem gần đây</h2>${recent.map(ref => `<button class="button" data-open-related="${esc(ref.id)}">${esc(ref.item.title)}</button>`).join("") || '<p>Nội dung bạn mở sẽ xuất hiện tại đây.</p>'}</section>`);
    }
  }

  function focusSearch(id = "case-search") { const input = document.getElementById(id); if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); } }
  function formFieldValue(id) {
    const editor = document.querySelector(`[contenteditable="true"][data-rich-editor="${CSS.escape(id)}"]`);
    return editor ? sanitizeRichHtml(editor.innerHTML) : document.getElementById(id)?.value?.trim() || "";
  }
  function setFormFieldValue(id, value = "") {
    const editor = document.querySelector(`[contenteditable="true"][data-rich-editor="${CSS.escape(id)}"]`);
    const field = document.getElementById(id);
    if (editor) editor.innerHTML = richHtml(value); else if (field) field.value = value;
  }
  function formData() {
    const field = (id) => formFieldValue(id);
    return { title: field("title"), category: field("category"), status: field("status"), device: field("device"), os: field("os"), symptoms: field("symptoms"), cause: field("cause"), resolution: field("resolution"), commands: field("commands"), result: field("result"), referenceUrl: field("reference-url"), color: safeTopicColor(document.getElementById("topic-color")?.value), tags: [...document.querySelectorAll("#tag-editor .tag")].map((node) => node.textContent.replace("×", "").trim()), linkedIds: readRelatedSelection(), attachments: state.pendingAttachmentsReady ? state.pendingAttachments : formExistingAttachments(), attachmentsTouched: state.pendingAttachmentsReady };
  }
  function saveForm(event) {
    event.preventDefault();
    const data = formData();
    if (data.referenceUrl && !safeReference(data.referenceUrl)) { toast("URL phải bắt đầu bằng http:// hoặc https://.", "error"); return; }
    if (!data.title || !data.category) { toast("Vui lòng điền tiêu đề và danh mục.", "error"); return; }
    const now = new Date().toISOString();
    let savedItem; let relationChanges = [];
    if (state.editingId) {
      const index = state.cases.findIndex((item) => item.id === state.editingId);
      const previous = state.cases[index];
      const revisions = revisionsBeforeEdit(previous, data);
      state.cases[index] = { ...previous, ...data, revisions, verifiedAt: null, attachments: data.attachmentsTouched ? data.attachments : previous.attachments || [], updatedAt: now };
      savedItem = state.cases[index]; relationChanges = applyRelatedLinks(savedItem, data.linkedIds);
      state.selectedId = state.editingId; toast("Đã lưu thay đổi cho case.");
    } else {
      const item = { ...data, id: uid(), favorite: false, deleted: false, createdAt: now, updatedAt: now, attachments: data.attachments || [] };
      state.cases.unshift(item); savedItem = item; relationChanges = applyRelatedLinks(item, data.linkedIds); state.selectedId = item.id; toast("Đã thêm case mới.");
    }
    if (save()) clearActiveDraft();
    state.pendingAttachments = []; state.pendingAttachmentsReady = false; state.editingId = null; state.view = "cases"; save(); render();
    syncRelatedChanges(relationChanges);
    if (!relationChanges.includes(savedItem)) syncItem("upsertCase", savedItem);
  }
  function noteFormData() {
    const field = (id) => formFieldValue(id);
    return { title: field("note-title"), category: field("note-category"), noteName: field("note-name"), content: field("note-content"), commands: field("note-commands"), result: field("note-result"), referenceUrl: field("reference-url"), color: safeTopicColor(document.getElementById("topic-color")?.value), tags: [...document.querySelectorAll("#note-tag-editor .tag")].map((node) => node.textContent.replace("×", "").trim()), linkedIds: readRelatedSelection(), attachments: state.pendingAttachmentsReady ? state.pendingAttachments : formExistingAttachments(), attachmentsTouched: state.pendingAttachmentsReady };
  }
  function getDrafts() {
    const drafts = readStoredValue(DRAFTS_KEY, []);
    return (Array.isArray(drafts) ? drafts : []).filter(draft => draft && typeof draft.id === "string" && draft.values).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  }
  function currentDraftForm() {
    return document.querySelector("#quick-case-form") || document.querySelector("#message-form") || document.querySelector("#case-form, #note-form");
  }
  function draftType(form) {
    if (form.id === "quick-case-form") return "quick";
    if (form.id === "message-form") return "message";
    if (form.id === "note-form") return state.knowledgeMode ? "knowledge" : "note";
    return "case";
  }
  function autoCaptureDraft() {
    const form = currentDraftForm();
    if (!form || form.dataset.draftCleared === "true") return null;
    const type = form.dataset.draftType || draftType(form);
    const values = {};
    form.querySelectorAll("input[id]:not([type=file]):not([type=checkbox]):not([type=radio]), textarea[id], select[id], [contenteditable=true][id]").forEach(field => { values[field.id] = formFieldValue(field.id); });
    const textIds = ["title", "device", "os", "symptoms", "cause", "resolution", "commands", "result", "note-title", "note-name", "note-content", "note-commands", "note-result", "message-title", "message-content", "quick-title", "quick-description"];
    const attachments = state.pendingAttachmentsReady ? state.pendingAttachments : type === "message" || type === "quick" ? [] : formExistingAttachments();
    if (!textIds.some(id => richTextToPlain(values[id] || "").trim()) && !attachments.length) {
      if (form.dataset.draftId) discardDraft(form.dataset.draftId);
      delete form.dataset.draftId;
      return null;
    }
    const currentEditingId = type === "case" ? state.editingId : type === "message" ? state.messageEditor?.id || null : type === "quick" ? null : state.noteEditingId;
    const editingId = form.hasAttribute("data-draft-editing-id") ? form.dataset.draftEditingId || null : currentEditingId;
    const drafts = getDrafts();
    const active = drafts.find(draft => draft.id === (form.dataset.draftId || state.activeDraftId) && draft.type === type && draft.editingId === editingId);
    const existing = active || (editingId ? drafts.find(draft => draft.type === type && draft.editingId === editingId) : null);
    const id = existing?.id || `draft-${type}-${uid()}`;
    const draft = {
      id, type, editingId, values, title:values.title || values["note-title"] || values["message-title"] || values["quick-title"] || "Bản nháp chưa có tiêu đề",
      updatedAt:new Date().toISOString(), tags:[...form.querySelectorAll("#tag-editor .tag, #note-tag-editor .tag")].map(node => node.textContent.replace("×", "").trim()),
      relatedIds:readRelatedSelection(), attachments:JSON.parse(JSON.stringify(attachments || []))
    };
    state.activeDraftId = id;
    form.dataset.draftId = id;
    form.dataset.draftType = type;
    form.dataset.draftEditingId = editingId || "";
    const saved = writeStoredValue(DRAFTS_KEY, [draft, ...drafts.filter(entry => entry.id !== id)]);
    let status = form.querySelector(".draft-save-status");
    if (!status) { status = document.createElement("p"); status.className = "draft-save-status subtle"; status.setAttribute("role", "status"); form.append(status); }
    status.textContent = saved ? "Bản nháp đã lưu trên máy" : "Chưa lưu được bản nháp trên máy";
    return draft;
  }
  function discardDraft(id) {
    const saved = writeStoredValue(DRAFTS_KEY, getDrafts().filter(draft => draft.id !== id));
    if (saved && state.activeDraftId === id) state.activeDraftId = null;
    return saved;
  }
  function clearActiveDraft() {
    const form = currentDraftForm();
    const id = form?.dataset.draftId || state.activeDraftId;
    if (id && !discardDraft(id)) return false;
    if (form) { form.dataset.draftCleared = "true"; delete form.dataset.draftId; }
    state.formDraft = null;
    state.activeDraftId = null;
    return true;
  }
  function resumeDraft(id) {
    const draft = getDrafts().find(entry => entry.id === id);
    if (!draft) { toast("Bản nháp này không còn trên máy.", "error"); return; }
    autoCaptureDraft();
    state.activeDraftId = id;
    state.formDraft = draft;
    state.pendingAttachments = JSON.parse(JSON.stringify(draft.attachments || []));
    state.pendingAttachmentsReady = true;
    state.messageEditor = null;
    state.quickCapture = null;
    if (draft.type === "message") {
      const previous = state.notes.find(item => item.id === draft.editingId && !item.deleted);
      state.view = "messages";
      state.messageEditor = {...previous, id:previous?.id, title:draft.values["message-title"] || "", content:draft.values["message-content"] || "", messageGroup:draft.values["message-group"] || ""};
    } else if (draft.type === "quick") {
      state.view = "cases";
      state.quickCapture = {};
    } else if (draft.type === "case") {
      state.view = "form";
      state.editingId = state.cases.some(item => item.id === draft.editingId && !item.deleted) ? draft.editingId : null;
    } else {
      state.view = "note-form";
      state.knowledgeMode = draft.type === "knowledge";
      state.noteEditingId = state.notes.some(item => item.id === draft.editingId && !item.deleted) ? draft.editingId : null;
    }
    render();
  }
  function captureFormDraft() {
    const form = currentDraftForm();
    if (!form) return;
    const requestedDraft = state.formDraft;
    const activeId = state.activeDraftId;
    const previousDraftId = form.dataset.draftId;
    const targetType = state.quickCapture ? "quick" : state.view === "form" ? "case" : state.view === "note-form" ? state.knowledgeMode ? "knowledge" : "note" : state.view === "messages" && state.messageEditor ? "message" : null;
    const targetEditingId = targetType === "case" ? state.editingId : targetType === "message" ? state.messageEditor?.id || null : targetType === "quick" ? null : state.noteEditingId;
    const formType = form.dataset.draftType || draftType(form);
    const formEditingId = form.hasAttribute("data-draft-editing-id") ? form.dataset.draftEditingId || null : targetEditingId;
    if (formType !== targetType || formEditingId !== targetEditingId || previousDraftId && activeId !== previousDraftId) {
      const restoringRequested = requestedDraft?.id === activeId && requestedDraft?.type === targetType && requestedDraft?.editingId === targetEditingId;
      if (!restoringRequested) state.formDraft = null;
      return;
    }
    const draft = autoCaptureDraft();
    if (!draft) return;
    if (requestedDraft?.id && requestedDraft.id !== draft.id) {
      state.formDraft = requestedDraft;
      state.activeDraftId = activeId;
      return;
    }
    const sameEditor = draft.type === targetType && draft.editingId === targetEditingId && (!previousDraftId || activeId === draft.id);
    state.formDraft = sameEditor ? draft : null;
    if (!sameEditor) state.activeDraftId = activeId;
  }
  function restoreFormDraft(deferred = false) {
    if (!state.formDraft) return;
    const form = currentDraftForm();
    if (!form) {
      if (!deferred) queueMicrotask(() => restoreFormDraft(true));
      return;
    }
    if (state.formDraft.type && state.formDraft.type !== draftType(form)) return;
    const values = state.formDraft.values || state.formDraft;
    for (const [id, value] of Object.entries(values)) {
      const editor = document.querySelector(`[contenteditable="true"][data-rich-editor="${CSS.escape(id)}"]`);
      const field = document.getElementById(id);
      if (editor) editor.innerHTML = richHtml(value);
      else if (field) field.value = value;
    }
    const tagEditor = document.querySelector("#tag-editor, #note-tag-editor");
    if (tagEditor && Array.isArray(state.formDraft.tags)) {
      tagEditor.querySelectorAll(".tag").forEach(node => node.remove());
      const input = tagEditor.querySelector("input");
      state.formDraft.tags.forEach(tag => { const node = document.createElement("span"); node.className = "tag"; node.innerHTML = `${esc(tag)} <button type="button" data-remove-tag="${esc(tag)}" aria-label="Xóa tag">×</button>`; tagEditor.insertBefore(node, input); });
    }
    const topicInput = document.getElementById("topic-color");
    if (topicInput) document.querySelectorAll("[data-topic-color]").forEach(node => { const active = node.dataset.topicColor.toLowerCase() === topicInput.value.toLowerCase(); node.classList.toggle("active", active); node.setAttribute("aria-pressed", String(active)); });
    if (Array.isArray(state.formDraft.relatedIds)) {
      document.querySelectorAll("#form-related-panel [data-link-id]").forEach(node => { node.checked = state.formDraft.relatedIds.includes(node.dataset.linkId); });
      filterRelatedOptions(document.getElementById("related-search")?.value || "");
    }
    form.dataset.draftId = state.formDraft.id || state.activeDraftId || "";
    state.formDraft = null;
    autoCaptureDraft();
  }
  function saveNoteForm(event) {
    event.preventDefault();
    const data = noteFormData();
    if (data.referenceUrl && !safeReference(data.referenceUrl)) { toast("URL phải bắt đầu bằng http:// hoặc https://.", "error"); return; }
    data.kind = state.knowledgeMode ? "knowledge" : "note";
    if (!data.title || !data.noteName) { toast("Vui lòng điền tiêu đề và tên ghi chú.", "error"); return; }
    const now = new Date().toISOString();
    let savedItem; let relationChanges = [];
    if (state.noteEditingId) {
      const index = state.notes.findIndex((item) => item.id === state.noteEditingId);
      const previous = state.notes[index];
      const revisions = revisionsBeforeEdit(previous, data);
      state.notes[index] = { ...previous, ...data, revisions, attachments: data.attachmentsTouched ? data.attachments : previous.attachments || [], updatedAt: now };
      savedItem = state.notes[index]; relationChanges = applyRelatedLinks(savedItem, data.linkedIds);
      state.noteSelectedId = state.noteEditingId; toast("Đã lưu thay đổi cho ghi chú.");
    } else {
      const item = { ...data, id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, favorite: false, createdAt: now, updatedAt: now, deleted: false, attachments: data.attachments || [] };
      state.notes.unshift(item); savedItem = item; relationChanges = applyRelatedLinks(item, data.linkedIds); state.noteSelectedId = item.id; toast("Đã thêm ghi chú mới.");
    }
    if (save()) clearActiveDraft();
    state.pendingAttachments = []; state.pendingAttachmentsReady = false; state.noteEditingId = null; state.view = "notes"; save(); render();
    syncRelatedChanges(relationChanges);
    if (!relationChanges.includes(savedItem)) syncItem("upsertNote", savedItem);
  }
  function rememberRichSelection(editor) {
    const selection = window.getSelection();
    if (!selection?.rangeCount || !editor.contains(selection.anchorNode)) return;
    state.richSelection = {id: editor.dataset.richEditor, range: selection.getRangeAt(0).cloneRange()};
  }
  function runRichCommand(editorId, command, value = null) {
    const editor = document.querySelector(`[contenteditable="true"][data-rich-editor="${CSS.escape(editorId)}"]`);
    if (!editor) return;
    editor.focus();
    if (state.richSelection?.id === editorId) {
      const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(state.richSelection.range);
    }
    const wasHighlighted = command === "hiliteColor" && richSelectionHasHighlight(editor);
    try { document.execCommand(command, false, command === "hiliteColor" && wasHighlighted ? "transparent" : value); } catch { /* Unsupported browser command; leave content unchanged. */ }
    if (command === "hiliteColor") setRichToolPressed(editorId, command, !wasHighlighted);
    rememberRichSelection(editor);
  }
  function richSelectionHasHighlight(editor) {
    const selection = window.getSelection();
    if (!selection?.rangeCount || !editor.contains(selection.anchorNode)) return false;
    const node = selection.anchorNode.nodeType === Node.TEXT_NODE ? selection.anchorNode.parentElement : selection.anchorNode;
    if (node?.closest("mark,[style*='background']")) return true;
    return Boolean(selection.getRangeAt(0).cloneContents().querySelector?.("mark,[style*='background']"));
  }
  function setRichToolPressed(editorId, command, pressed) {
    const tool = document.querySelector(`button[data-rich-command="${CSS.escape(command)}"][data-rich-editor="${CSS.escape(editorId)}"]`);
    if (!tool) return;
    tool.setAttribute("aria-pressed", String(Boolean(pressed)));
    tool.classList.toggle("is-active", Boolean(pressed));
  }
  function parseTagsInput(event) {
    const input = event.target; if (event.key !== "Enter") return; event.preventDefault(); const value = input.value.trim(); if (!value) return; const editor = input.closest(".tag-input"); if (editor.querySelector(`[data-remove-tag="${CSS.escape(value)}"]`)) return; const tag = document.createElement("span"); tag.className = "tag"; tag.innerHTML = `${esc(value)} <button type="button" data-remove-tag="${esc(value)}" aria-label="Xóa tag">×</button>`; editor.insertBefore(tag, input); input.value = "";
  }
  async function readAttachments(files) {
    captureFormDraft();
    const selected = [...files].slice(0, 6);
    const existing = state.pendingAttachmentsReady ? state.pendingAttachments : formExistingAttachments();
    state.pendingAttachments = [...existing];
    state.pendingAttachmentsReady = true;
    for (const file of selected) {
      const src = file.type.startsWith("image/") ? await new Promise((resolve) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.readAsDataURL(file); }) : "";
      state.pendingAttachments.push({ name: file.name, src });
    }
    render(); toast(`${state.pendingAttachments.length} tệp đã sẵn sàng đính kèm.`);
  }

  function addAttachmentUrl(inputId) {
    captureFormDraft();
    const input = document.getElementById(inputId);
    const url = input?.value.trim() || "";
    if (!/^https?:\/\/[^\s]+$/i.test(url)) {
      toast("Vui lòng nhập URL hình ảnh hợp lệ.", "error");
      return;
    }
    const existing = state.pendingAttachmentsReady ? state.pendingAttachments : formExistingAttachments();
    const name = decodeURIComponent(url.split("/").pop()?.split("?")[0] || "Ảnh từ URL");
    state.pendingAttachmentsReady = true;
    state.pendingAttachments = [...existing, { name, src: url, url, type: "image/url" }];
    render();
    toast("Đã thêm ảnh từ URL.");
  }
  function exportData() {
    const payload = { format: "IT Case Notes backup", version: 3, exportedAt: new Date().toISOString(), categories: state.categories, cases: state.cases, notes: state.notes, categoryIcons:state.categoryIcons, customTemplates:state.customTemplates };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = `it-case-notes-backup-${new Date().toISOString().slice(0, 10)}.json`; link.click(); URL.revokeObjectURL(url); toast("Đã xuất bản sao dữ liệu.");
  }
  function importData(file) {
    const reader = new FileReader();
    reader.onload = async () => {
      let payload;
      try {
        payload = JSON.parse(reader.result);
        if (!Array.isArray(payload.cases) || !Array.isArray(payload.categories) || !payload.categories.every(name => typeof name === "string")) throw new Error("invalid");
        if (payload.notes !== undefined && !Array.isArray(payload.notes)) throw new Error("invalid");
        const items = [...payload.cases, ...(payload.notes || [])];
        if (!items.every(item => item && typeof item.id === "string" && item.id && typeof item.title === "string" && (item.attachments === undefined || Array.isArray(item.attachments)))) throw new Error("invalid");
        if (new Set(items.map(item => item.id)).size !== items.length) throw new Error("invalid");
      } catch {
        toast("File sao lưu không đúng định dạng IT Case Notes.", "error");
        return;
      }
      autoCaptureDraft();
      const previous = {cases:state.cases, notes:state.notes, categories:state.categories, categoryIcons:state.categoryIcons, customTemplates:state.customTemplates, purgedIds:state.purgedIds, selectedId:state.selectedId, noteSelectedId:state.noteSelectedId, pending:[...pendingSync]};
      const now = new Date().toISOString();
      const normalize = item => ({...decodeExtendedItem({...item, attachments:item.attachments || []}), category:item.category || "Khác", tags:Array.isArray(item.tags) ? item.tags : [], createdAt:item.createdAt || now, updatedAt:now});
      state.cases = payload.cases.map(normalize);
      state.notes = (payload.notes || []).map(normalize).filter(item => item.id !== "itcn-settings-v1");
      state.categories = [...new Set([...payload.categories, ...[...state.cases, ...state.notes].map(item => item.category), "Khác"])];
      state.categoryIcons = payload.categoryIcons && typeof payload.categoryIcons === "object" && !Array.isArray(payload.categoryIcons) ? payload.categoryIcons : {};
      state.customTemplates = Array.isArray(payload.customTemplates) ? payload.customTemplates : null;
      state.purgedIds = new Set();
      state.selectedId = state.cases.find(item => !item.deleted)?.id || null;
      state.noteSelectedId = state.notes.find(item => !item.deleted)?.id || null;
      pendingSync.clear();
      const enqueue = (action, item) => {
        const request = action === "upsertCategory" ? {action, name:item.name} : {action, item};
        pendingSync.set(`${action}:${item.id || item.name}`, {...request, queueId:uid(), queuedAt:Date.now()});
      };
      for (const name of state.categories) enqueue("upsertCategory", {name});
      for (const item of state.cases) enqueue("upsertCase", item);
      for (const item of state.notes) enqueue("upsertNote", item);
      enqueue("upsertNote", {id:"itcn-settings-v1", kind:"configuration", title:"Thiết lập ứng dụng", deleted:true, attachments:[], createdAt:now, updatedAt:now, configuration:{categories:state.categories, categoryIcons:state.categoryIcons, templates:state.customTemplates}});
      if (!save({replace:true})) {
        Object.assign(state, {cases:previous.cases, notes:previous.notes, categories:previous.categories, categoryIcons:previous.categoryIcons, customTemplates:previous.customTemplates, purgedIds:previous.purgedIds, selectedId:previous.selectedId, noteSelectedId:previous.noteSelectedId});
        pendingSync.clear();
        for (const [key, request] of previous.pending) pendingSync.set(key, request);
        updateSync("Chưa lưu được trên máy");
        toast("Chưa thể khôi phục vì không lưu được dữ liệu trên máy. Hãy giữ file sao lưu và thử lại sau.", "error");
        return;
      }
      render();
      updateSync("Đã lưu trên máy · Chờ đồng bộ");
      await flushPendingSync();
      toast(pendingSync.size ? "Đã khôi phục trên máy. Dữ liệu đang chờ đồng bộ." : "Đã khôi phục và đồng bộ dữ liệu lên Google Sheet.");
    };
    reader.onerror = () => toast("Không đọc được file sao lưu.", "error");
    reader.readAsText(file);
  }

  let caseSelectionTimer = null;
  let noteSelectionTimer = null;
  const focusPanel = (id) => requestAnimationFrame(() => {
    const panel = document.getElementById(id);
    if (!panel) return;
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
    panel.focus({ preventScroll: true });
  });
  const openCaseDetail = (id) => {
    clearTimeout(caseSelectionTimer);
    rememberItem("case", id);
    state.selectedId = id; state.view = "detail"; render(); focusPanel("case-detail-panel");
  };
  const openNoteDetail = (id) => {
    clearTimeout(noteSelectionTimer);
    rememberItem("note", id);
    state.noteSelectedId = id; state.view = "note-detail"; render(); focusPanel("note-detail-panel");
  };

  function toggleFavorite(type, id) {
    const collection = type === "note" ? state.notes : state.cases;
    const item = collection.find((entry) => entry.id === id);
    if (!item || item.deleted) return;
    item.favorite = !item.favorite;
    save(); render();
    syncItem(type === "note" ? "upsertNote" : "upsertCase", item);
    toast(item.favorite ? "Đã thêm vào yêu thích." : "Đã bỏ khỏi yêu thích.");
  }

  function duplicateNote() {
    const original = getNote();
    if (!original) return;
    const now = new Date().toISOString();
    const copy = { ...original, id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title: `${original.title} (Bản sao)`, favorite: false, deleted: false, createdAt: now, updatedAt: now, attachments: [...(original.attachments || [])] };
    state.notes.unshift(copy); state.noteSelectedId = copy.id; state.view = "note-detail"; save(); render(); syncItem("upsertNote", copy); toast("Đã nhân bản ghi chú.");
  }

  function pruneLinkedReferences(deletedId) {
    const now = new Date().toISOString();
    for (const entry of [...state.cases, ...state.notes]) {
      if (entry.id === deletedId || entry.deleted || !(entry.linkedIds || []).includes(deletedId)) continue;
      entry.linkedIds = (entry.linkedIds || []).filter(id => id !== deletedId);
      entry.updatedAt = now;
      syncItem(state.cases.includes(entry) ? "upsertCase" : "upsertNote", entry);
    }
  }

  function deleteNote() {
    const item = getNote();
    if (!item) return;
    item.deleted = true; item.favorite = false; item.updatedAt = new Date().toISOString();
    pruneLinkedReferences(item.id);
    state.noteSelectedId = activeNotes()[0]?.id || null; state.view = "notes"; save(); render(); syncItem("upsertNote", item); toast("Đã chuyển ghi chú vào thùng rác.");
  }

  function trashTombstone(item) {
    return {id:item.id, kind:"purged", deleted:true, title:"", category:"", status:"", device:"", os:"", symptoms:"", cause:"", resolution:"", commands:"", result:"", noteName:"", content:"", tags:[], attachments:[], linkedIds:[], referenceUrl:"", favorite:false, createdAt:item.createdAt, updatedAt:new Date().toISOString()};
  }

  function permanentlyDeleteTrash(type, id) {
    const collection = type === "case" ? state.cases : state.notes;
    const item = collection.find(entry => entry.id === id && entry.deleted);
    if (!item) return;
    state.purgedIds.add(id);
    pruneLinkedReferences(id);
    syncItem(type === "case" ? "upsertCase" : "upsertNote", trashTombstone(item));
    if (type === "case") state.cases = state.cases.filter(entry => entry.id !== id);
    else state.notes = state.notes.filter(entry => entry.id !== id);
    if (state.selectedId === id) state.selectedId = activeCases()[0]?.id || null;
    if (state.noteSelectedId === id) state.noteSelectedId = activeNotes()[0]?.id || null;
    save(); render(); toast("Đã xóa vĩnh viễn khỏi thùng rác.");
  }

  function emptyTrash() {
    const deletedCases = state.cases.filter(item => item.deleted);
    const deletedNotes = state.notes.filter(item => item.deleted);
    if (!deletedCases.length && !deletedNotes.length) return;
    for (const item of deletedCases) { state.purgedIds.add(item.id); pruneLinkedReferences(item.id); syncItem("upsertCase", trashTombstone(item)); }
    for (const item of deletedNotes) { state.purgedIds.add(item.id); pruneLinkedReferences(item.id); syncItem("upsertNote", trashTombstone(item)); }
    state.cases = state.cases.filter(item => !item.deleted);
    state.notes = state.notes.filter(item => !item.deleted);
    state.selectedId = activeCases()[0]?.id || null;
    state.noteSelectedId = activeNotes()[0]?.id || null;
    save(); render(); toast(`Đã xóa ${deletedCases.length + deletedNotes.length} mục khỏi thùng rác.`);
  }

  document.addEventListener("click", (event) => {
    const topicColor = event.target.closest("[data-topic-color]");
    if (topicColor) {
      const input = document.getElementById("topic-color");
      if (input) {
        input.value = safeTopicColor(topicColor.dataset.topicColor);
        document.querySelectorAll("[data-topic-color]").forEach(node => { const active = node.dataset.topicColor.toLowerCase() === input.value.toLowerCase(); node.classList.toggle("active", active); node.setAttribute("aria-pressed", String(active)); });
      }
      return;
    }
    const richTool = event.target.closest("[data-rich-command]");
    if (richTool?.tagName === "BUTTON") { runRichCommand(richTool.dataset.richEditor, richTool.dataset.richCommand, richTool.dataset.richValue || null); return; }
    if (event.target.classList.contains("message-modal") || event.target.closest("[data-message-popup-close]")) { state.messagePopupId = null; render(); return; }
    const actionTarget = event.target.closest("[data-action]");
    const action = actionTarget?.dataset.action;
    const review = event.target.closest("[data-review-key]");
    if (review) {
      const grid = review.closest(".collapsible-workspace");
      const closed = !grid.classList.contains("review-collapsed");
      localStorage.setItem(`itcn-panel-${review.dataset.reviewKey}`, closed ? "closed" : "open");
      render(); return;
    }
    const messageButton = event.target.closest("[data-message-action]");
    if (messageButton) {
      const item = state.notes.find(entry => entry.kind === "message" && entry.id === messageButton.dataset.messageId);
      const operation = messageButton.dataset.messageAction;
      if (document.getElementById("message-form")) autoCaptureDraft();
      if (operation === "new") { state.activeDraftId = null; state.formDraft = null; state.messageEditor = {title:"", content:""}; state.messagePopupId = null; }
      if (operation === "cancel") state.messageEditor = null;
      if (operation === "open" && item) { state.messagePopupId = item.id; state.messageEditor = null; }
      if (operation === "edit" && item) { state.messageEditor = {...item}; state.messagePopupId = null; }
      if (operation === "copy" && item) { copyMessageContent(item); return; }
      if (operation === "pin" && item) { item.pinned = !item.pinned; item.updatedAt = new Date().toISOString(); save(); syncItem("upsertNote", item); }
      if (operation === "delete" && item) {
        if (!confirm(`Xóa sổ note “${item.title}”?`)) return;
        item.deleted = true; item.updatedAt = new Date().toISOString(); state.messagePopupId = null;
        if (state.messageEditor?.id === item.id) state.messageEditor = null;
        save(); syncItem("upsertNote", item); toast("Đã chuyển sổ note vào thùng rác.");
      }
      render(); document.getElementById("message-title")?.focus(); return;
    }
    if (action === "open-cloudinary") { event.preventDefault(); if (document.querySelector("#case-form, #note-form")) captureFormDraft(); state.cloudinaryOpen = true; render(); return; }
    if (action === "close-cloudinary" || event.target.classList.contains("cloudinary-modal")) { if (document.querySelector("#case-form, #note-form")) captureFormDraft(); state.cloudinaryOpen = false; render(); return; }
    if (action === "embed-reference") {
      const url = safeReference(actionTarget.dataset.url); if (!url) return;
      const frame = document.createElement('iframe'); frame.src = url; frame.title = "Trang web tham khảo"; frame.referrerPolicy = "no-referrer"; frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-popups'); frame.loading = "lazy";
      document.getElementById('reference-frame').replaceChildren(frame); actionTarget.disabled = true; return;
    }
    if (action === "new-category" || action === "new-template") { state.editor = {type:action === "new-category" ? "category" : "template"}; render(); return; }
    if (action === "close-config") {state.editor = null; render(); return;}
    const editCategoryNew = event.target.closest('[data-edit-category-new]');
    if(editCategoryNew) {state.editor={type:"category",name:editCategoryNew.dataset.editCategoryNew}; render(); return;}
    const deleteCategory = event.target.closest('[data-delete-category]');
    if(deleteCategory) {
      const name = deleteCategory.dataset.deleteCategory;
      if (name === "Khác") { toast("Không thể xóa danh mục mặc định Khác.", "error"); return; }
      const used = [...state.cases, ...state.notes].filter(item => !item.deleted && item.category === name);
      if (!confirm(`${used.length ? `Có ${used.length} nội dung đang dùng danh mục này. Chuyển sang Khác rồi ` : ""}xóa danh mục “${name}”?`)) return;
      if (used.length && !state.categories.includes("Khác")) state.categories.push("Khác");
      for (const item of used) { item.category = "Khác"; item.updatedAt = new Date().toISOString(); syncItem(state.cases.includes(item) ? "upsertCase" : "upsertNote", item); }
      state.customTemplates = availableTemplates().map(template => ({...template, category: template.category === name ? "Khác" : template.category}));
      state.categories = state.categories.filter(category => category !== name); delete state.categoryIcons[name];
      saveConfiguration(); render(); toast("Đã xóa danh mục."); return;
    }
    const editTemplate = event.target.closest('[data-edit-template]');
    if(editTemplate) {state.editor={type:"template",id:editTemplate.dataset.editTemplate}; render(); return;}
    const deleteTemplate = event.target.closest('[data-delete-template]');
    if(deleteTemplate) {if(confirm('Xóa mẫu case này? Các case đã tạo sẽ được giữ lại.')) {state.customTemplates = availableTemplates().filter(item => item.id !== deleteTemplate.dataset.deleteTemplate); saveConfiguration(); render();} return;}
    const related = event.target.closest('[data-open-related]');
    if (related) { const id = related.dataset.openRelated; if (state.cases.some(item => item.id === id)) openCaseDetail(id); else openNoteDetail(id); return; }
    if (action === "apply-template") { const id = document.getElementById('case-template').value; const template = availableTemplates().find(item => item.id === id); if (!template) return; if (Object.keys(template.fields).some(key => formFieldValue(key)) && !confirm('Thay nội dung các trường bằng mẫu đã chọn?')) return; setFormFieldValue('category', template.category); for (const [key,value] of Object.entries(template.fields)) setFormFieldValue(key, value); return; }
    if (action === "manage-links") { const editor = document.querySelector('.link-editor'); if (editor) { editor.hidden = false; filterRelatedOptions(""); document.getElementById('related-search')?.focus(); } return; }
    if (action === "save-links" || action === "verify-item") {
      const isCase = Boolean(document.getElementById('case-detail-panel')); const item = isCase ? getCase() : getNote(); if (!item) return;
      let relationChanges = [];
      if(action === "save-links") relationChanges = applyRelatedLinks(item, [...document.querySelectorAll('[data-link-id]:checked')].map(node => node.dataset.linkId));
      else item.verifiedAt = item.verifiedAt ? null : new Date().toISOString();
      item.updatedAt = new Date().toISOString(); save(); render(); syncRelatedChanges(relationChanges); if (!relationChanges.includes(item)) syncItem(isCase ? 'upsertCase' : 'upsertNote', item); return;
    }
    if (action === "retry-sync") { for (const payload of pendingSync.values()) syncItem(payload.action, payload.item || {name: payload.name}); if (!pendingSync.size) hydrateFromCloud(); return; }
    if (action === "empty-trash") { if (confirm("Xóa vĩnh viễn toàn bộ case và ghi chú trong thùng rác?")) emptyTrash(); return; }
    if (action === "remove-attachment") {
      event.preventDefault(); event.stopPropagation();
      captureFormDraft();
      const current = state.pendingAttachmentsReady ? [...state.pendingAttachments] : [...formExistingAttachments()];
      current.splice(Number(actionTarget.dataset.attachmentIndex), 1);
      state.pendingAttachments = current; state.pendingAttachmentsReady = true; render(); toast("Đã bỏ tệp đính kèm khỏi biểu mẫu."); return;
    }
    if (event.target.classList.contains("image-lightbox") || action === "close-image") { state.lightbox = null; render(); return; }
    if (action === "open-image") { state.lightbox = { src: actionTarget.dataset.imageSrc, alt: actionTarget.dataset.imageAlt || "Ảnh đính kèm" }; render(); return; }
    if (action === "toggle-case-favorite" || action === "toggle-note-favorite") { event.preventDefault(); event.stopPropagation(); toggleFavorite(action === "toggle-note-favorite" ? "note" : "case", actionTarget.dataset.id); return; }
    const view = event.target.closest("[data-view]"); if (view) { state.knowledgeMode = view.dataset.view === "knowledge"; state.view = view.dataset.view; render(); return; }
    const select = event.target.closest("[data-select-case]"); if (select) {
      const id = select.dataset.selectCase;
      if (state.view === "search" || window.matchMedia("(max-width: 820px)").matches) { openCaseDetail(id); return; }
      if (event.detail >= 2) { openCaseDetail(id); return; }
      clearTimeout(caseSelectionTimer);
      state.selectedId = id;
      if (state.view === "search") state.view = "cases";
      render();
      return;
    }
    const noteSelect = event.target.closest("[data-select-note]"); if (noteSelect) {
      const id = noteSelect.dataset.selectNote;
      if (state.view === "search" || window.matchMedia("(max-width: 820px)").matches) { openNoteDetail(id); return; }
      if (event.detail >= 2) { openNoteDetail(id); return; }
      clearTimeout(noteSelectionTimer);
      state.noteSelectedId = id;
      render();
      return;
    }
    if (action === "add-case") { state.view = "form"; state.editingId = null; state.pendingAttachments = []; state.pendingAttachmentsReady = false; render(); return; }
    if (action === "add-case-attachment-url") { addAttachmentUrl("attachment-url"); return; }
    if (action === "add-note-attachment-url") { addAttachmentUrl("note-attachment-url"); return; }
    if (action === "cancel-form") { state.view = "cases"; state.editingId = null; state.pendingAttachments = []; state.pendingAttachmentsReady = false; render(); return; }
    if (action === "back-to-cases") { state.view = "cases"; render(); return; }
    if (action === "add-note") { state.view = "note-form"; state.noteEditingId = null; state.pendingAttachments = []; state.pendingAttachmentsReady = false; render(); return; }
    if (action === "back-to-notes") { state.view = "notes"; state.noteEditingId = null; state.pendingAttachments = []; state.pendingAttachmentsReady = false; render(); return; }
    if (action === "edit-note") { state.view = "note-form"; state.noteEditingId = state.noteSelectedId; state.pendingAttachments = []; state.pendingAttachmentsReady = false; render(); return; }
    if (action === "duplicate-note") { duplicateNote(); return; }
    if (action === "delete-note") { deleteNote(); return; }
    if (action === "search-notes") { state.noteSearch = document.getElementById("note-search")?.value || state.noteSearch; state.view = "notes"; render(); return; }
    if (action === "edit-case") { state.view = "form"; state.editingId = state.selectedId; state.pendingAttachments = []; state.pendingAttachmentsReady = false; render(); return; }
    if (action === "duplicate-case") { const original = getCase(); if (!original) return; const now = new Date().toISOString(); const copy = { ...original, id: uid(), title: `${original.title} (Bản sao)`, favorite: false, deleted: false, createdAt: now, updatedAt: now }; state.cases.unshift(copy); state.selectedId = copy.id; save(); render(); syncItem("upsertCase", copy); toast("Đã nhân bản case."); return; }
    if (action === "delete-case") { const item = getCase(); if (!item) return; item.deleted = true; item.updatedAt = new Date().toISOString(); pruneLinkedReferences(item.id); state.selectedId = activeCases()[0]?.id || null; save(); render(); syncItem("upsertCase", item); toast("Đã chuyển case vào thùng rác."); return; }
    if (action === "search") { state.search = document.getElementById("case-search")?.value || document.getElementById("global-search")?.value || state.search; state.view = state.view === "search" ? "search" : "cases"; render(); return; }
    if (action === "export") { exportData(); return; }
    if (action === "import") { document.getElementById("settings-import")?.click(); return; }
    if (action === "add-category") { const value = window.prompt("Tên danh mục mới:"); if (value?.trim() && !state.categories.includes(value.trim())) { state.categories.push(value.trim()); save(); render(); syncItem("upsertCategory", { name: value.trim() }); toast("Đã thêm danh mục."); } return; }
    if (event.target.closest("[data-copy-code]")) { navigator.clipboard?.writeText(event.target.closest("[data-copy-code]").dataset.copyCode); toast("Đã sao chép lệnh."); return; }
    const restore = event.target.closest("[data-restore-case]"); if (restore) { const item = getCase(restore.dataset.restoreCase); if (item) { item.deleted = false; item.updatedAt = new Date().toISOString(); save(); render(); syncItem("upsertCase", item); toast("Đã khôi phục case."); } return; }
    const restoreNote = event.target.closest("[data-restore-note]"); if (restoreNote) { const item = getNote(restoreNote.dataset.restoreNote); if (item) { item.deleted = false; item.updatedAt = new Date().toISOString(); save(); render(); syncItem("upsertNote", item); toast("Đã khôi phục ghi chú."); } return; }
    const deleteTrashCase = event.target.closest("[data-delete-trash-case]"); if (deleteTrashCase) { if (confirm("Xóa vĩnh viễn case này?")) permanentlyDeleteTrash("case", deleteTrashCase.dataset.deleteTrashCase); return; }
    const deleteTrashNote = event.target.closest("[data-delete-trash-note]"); if (deleteTrashNote) { if (confirm("Xóa vĩnh viễn ghi chú này?")) permanentlyDeleteTrash("note", deleteTrashNote.dataset.deleteTrashNote); return; }
    const editCategory = event.target.closest("[data-edit-category]"); if (editCategory) { const oldName = editCategory.dataset.editCategory; const next = window.prompt("Đổi tên danh mục:", oldName); if (next?.trim() && next.trim() !== oldName && !state.categories.includes(next.trim())) { const index = state.categories.indexOf(oldName); state.categories[index] = next.trim(); state.cases.forEach((item) => { if (item.category === oldName) item.category = next.trim(); }); save(); render(); syncItem("upsertCategory", { name: next.trim() }); state.cases.filter((item) => item.category === next.trim()).forEach((item) => syncItem("upsertCase", item)); toast("Đã cập nhật danh mục."); } return; }
    const removeTag = event.target.closest("[data-remove-tag]"); if (removeTag) { removeTag.closest(".tag")?.remove(); return; }
  });
  document.addEventListener("dblclick", (event) => {
    const select = event.target.closest("[data-select-case]");
    if (select) { openCaseDetail(select.dataset.selectCase); return; }
    const noteSelect = event.target.closest("[data-select-note]");
    if (noteSelect) openNoteDetail(noteSelect.dataset.selectNote);
  });
  document.addEventListener("input", (event) => {
    if (event.target.id === "case-search" || event.target.id === "global-search") { state.search = event.target.value; const id = event.target.id; render(); focusSearch(id); }
    if (event.target.id === "note-search") { state.noteSearch = event.target.value; render(); focusSearch("note-search"); }
    if (event.target.id === "related-search") {
      filterRelatedOptions(event.target.value);
    }
  });
  document.addEventListener("mousedown", (event) => {
    const tool = event.target.closest("[data-rich-command]");
    if (tool) {
      const editor = document.querySelector(`[contenteditable="true"][data-rich-editor="${CSS.escape(tool.dataset.richEditor)}"]`);
      if (editor) rememberRichSelection(editor);
      if (tool.tagName === "BUTTON") event.preventDefault();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.lightbox) { state.lightbox = null; render(); return; }
    if (event.key === "Escape" && state.cloudinaryOpen) { state.cloudinaryOpen = false; render(); return; }
    if (event.key === "Escape" && state.messagePopupId) { state.messagePopupId = null; render(); return; }
    const actionTarget = event.target.closest("[data-action]");
    if ((event.key === "Enter" || event.key === " ") && actionTarget && ["toggle-case-favorite", "toggle-note-favorite", "open-image", "close-image"].includes(actionTarget.dataset.action)) { event.preventDefault(); actionTarget.click(); return; }
    if (event.target.closest(".tag-input")) parseTagsInput(event);
    if (event.key === "Enter" && (event.target.id === "case-search" || event.target.id === "global-search")) { event.preventDefault(); state.search = event.target.value; render(); }
    if (event.key === "Enter" && event.target.id === "note-search") { event.preventDefault(); state.noteSearch = event.target.value; render(); }
  });
  document.addEventListener("change", (event) => {
    if (event.target.matches("[data-rich-command]")) { runRichCommand(event.target.dataset.richEditor, event.target.dataset.richCommand, event.target.value || null); event.target.value = ""; return; }
    if (event.target.matches("[data-link-id]")) { filterRelatedOptions(document.getElementById("related-search")?.value || ""); return; }
    if (event.target.dataset.sortKey) {state.sortOrders[event.target.dataset.sortKey] = event.target.value; save(); render(); return;}
    if (event.target.dataset.filter === "category") { state.category = event.target.value === "Tất cả danh mục" ? "Tất cả" : event.target.value; render(); }
    if (event.target.dataset.filter === "status") { state.status = event.target.value === "Tất cả trạng thái" ? "Tất cả" : event.target.value; render(); }
    if (event.target.dataset.filter === "time") { state.time = event.target.value; render(); }
    if (event.target.dataset.noteFilter === "category") { state.noteCategory = event.target.value === "Tất cả danh mục" ? "Tất cả" : event.target.value; render(); }
    if (event.target.dataset.setting === "theme") { state.theme = event.target.value; save(); render(); }
    if (event.target.dataset.setting === "pageSize") { state.pageSize = event.target.value.startsWith("50") ? "50" : "20"; save(); toast("Đã cập nhật tùy chọn hiển thị."); }
    if (event.target.id === "attachment-input" && event.target.files.length) readAttachments(event.target.files);
    if (event.target.id === "settings-import" && event.target.files.length) importData(event.target.files[0]);
  });
  document.addEventListener("submit", (event) => {
    if (event.target.id === "message-form") {
      event.preventDefault();
      const title = document.getElementById("message-title").value.trim();
      if (!title) { toast("Vui lòng nhập tiêu đề sổ note.", "error"); return; }
      const now = new Date().toISOString();
      const previous = state.notes.find(item => item.kind === "message" && item.id === state.messageEditor?.id);
      const item = {...previous, id:previous?.id || `message-${uid()}`, kind:"message", title, content:sanitizeRichHtml(formFieldValue("message-content")), messageGroup:document.getElementById("message-group").value.trim(), pinned:Boolean(previous?.pinned), category:"Lời nhắn", noteName:title, createdAt:previous?.createdAt || now, updatedAt:now, deleted:false, favorite:false, attachments:[]};
      item.revisions = previous ? revisionsBeforeEdit(previous, item) : [];
      if (previous) Object.assign(previous, item); else state.notes.unshift(item);
      if (save()) clearActiveDraft();
      state.messageEditor = null; render(); syncItem("upsertNote", item); toast("Đã lưu sổ note."); return;
    }
    if (event.target.id === "case-form") saveForm(event);
    if (event.target.id === "note-form") saveNoteForm(event);
    if (event.target.id === "configuration-form") {
      event.preventDefault(); const name = document.getElementById('config-name').value.trim(); if(!name) return;
      if(state.editor.type === "category") {
        const old = state.editor.name;
        if(state.categories.includes(name) && name !== old) {toast('Tên danh mục đã tồn tại.', 'error'); return;}
        if(old) state.categories = state.categories.map(value => value === old ? name : value); else state.categories.push(name);
        state.categoryIcons[name] = document.querySelector('[name="category-icon"]:checked')?.value || 'folder';
        if(old && old !== name) {
          delete state.categoryIcons[old];
          for(const item of [...state.cases,...state.notes]) if(item.category === old) {item.category = name; item.updatedAt = new Date().toISOString(); syncItem(state.cases.includes(item) ? 'upsertCase' : 'upsertNote',item);}
          state.customTemplates = availableTemplates().map(template => ({...template,category:template.category === old ? name : template.category}));
        }
        syncItem('upsertCategory',{name});
      } else {
        const fields = {}; for(const key of ['device','os','symptoms','cause','resolution','commands','result']) {const value = document.getElementById(`template-${key}`).value.trim(); if(value) fields[key] = value;}
        const template = {id:state.editor.id || `template-${Date.now()}`,name,category:document.getElementById('config-category').value,fields};
        const templates = availableTemplates(); state.customTemplates = [...templates.filter(item => item.id !== template.id),template];
      }
      state.editor = null; saveConfiguration(); render(); toast('Đã lưu thiết lập.');
    }
  });
  document.addEventListener("input", event => {
    if (event.target.closest("#quick-case-form, #case-form, #note-form, #message-form")) autoCaptureDraft();
  }, true);
  document.addEventListener("change", event => {
    if (event.target.closest("#quick-case-form, #case-form, #note-form, #message-form")) autoCaptureDraft();
  }, true);
  document.addEventListener("click", event => {
    if (currentDraftForm()) autoCaptureDraft();
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (["add-case", "add-note"].includes(action)) state.activeDraftId = null;
    queueMicrotask(() => {
      const form = currentDraftForm();
      if (form?.dataset.draftId) autoCaptureDraft();
    });
  }, true);
  document.addEventListener("submit", event => {
    if (!["quick-case-form", "case-form", "note-form", "message-form"].includes(event.target.id)) return;
    autoCaptureDraft();
  }, true);
  window.addEventListener("pagehide", () => { autoCaptureDraft(); save(); });
  window.addEventListener("online", () => {
    clearTimeout(retryTimer);
    retryTimer = null;
    retryDelay = 5000;
    hydrateFromCloud();
  });
  window.addEventListener("offline", () => updateSync("Ngoại tuyến · Đã lưu trên máy"));
  window.addEventListener("storage", event => {
    if (event.key !== WORKSPACE_KEY || !event.newValue) return;
    const incoming = readStoredValue(WORKSPACE_KEY, {});
    captureFormDraft();
    mergePersistedWorkspace();
    const pendingConfiguration = pendingSync.get("upsertNote:itcn-settings-v1")?.item?.configuration;
    const configuration = pendingConfiguration || incoming;
    if (Array.isArray(configuration.categories)) state.categories = configuration.categories;
    if (configuration.categoryIcons) state.categoryIcons = configuration.categoryIcons;
    if ("templates" in configuration || "customTemplates" in configuration) state.customTemplates = configuration.templates ?? configuration.customTemplates ?? null;
    render();
    updateSync(pendingSync.size ? "Đã lưu trên máy · Chờ đồng bộ" : cloudState.status);
    scheduleSyncRetry();
  });
  save(); render();
  hydrateFromCloud();
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.warn("Chưa lưu được giao diện để mở ngoại tuyến", error.message);
    });
  }
})();
