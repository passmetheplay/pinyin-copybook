import { pinyin } from "./vendor/pinyin-pro.js";

const ROWS_PER_PAGE = 12;
const MAX_CHARS = 24;
const COLS_PER_ROW = 8;

const gradeSelect = document.getElementById("grade-select");
const titleInput = document.getElementById("title-input");
const gridSelect = document.getElementById("grid-select");
const colorSelect = document.getElementById("color-select");
const traceSelect = document.getElementById("trace-select");
const pinyinToggle = document.getElementById("pinyin-toggle");
const textInput = document.getElementById("text-input");
const charStatus = document.getElementById("char-status");
const pagesEl = document.getElementById("pages");
const printBtn = document.getElementById("btn-print");

let grades = [];
let defaultGradeText = "";

function clearElement(el) {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
}

function getPinyinSymbols(chars) {
  try {
    return pinyin(chars.join(""), { type: "array", toneType: "symbol" });
  } catch {
    return chars.map(() => "");
  }
}

function extractHanzi(raw) {
  return Array.from((raw || "").replace(/\s+/g, ""))
    .filter((ch) => /[\u4e00-\u9fff]/.test(ch))
    .slice(0, MAX_CHARS);
}

function buildRow(ch, pyText, isMi, traceMode, showPinyin) {
  const row = document.createElement("div");
  row.className = "copy-row";

  for (let col = 0; col < COLS_PER_ROW; col += 1) {
    const wrap = document.createElement("div");
    wrap.className = "cell-wrap";

    if (showPinyin) {
      const py = document.createElement("div");
      py.className = "cell-pinyin";
      py.textContent = col === 0 ? pyText : "";
      wrap.appendChild(py);
    }

    const box = document.createElement("div");
    let cls = isMi ? "tian-box mi" : "tian-box";
    if (col === 0) {
      // Example model character stays dark ink
    } else if (
      traceMode === "all" ||
      (traceMode !== "0" && col <= Number(traceMode))
    ) {
      cls += " trace";
    } else {
      cls += " blank";
    }
    box.className = cls;

    const span = document.createElement("span");
    span.textContent = ch;
    box.appendChild(span);
    wrap.appendChild(box);
    row.appendChild(wrap);
  }

  return row;
}

function render() {
  clearElement(pagesEl);

  const chars = extractHanzi(textInput.value);
  const pageCount = Math.max(1, Math.ceil(chars.length / ROWS_PER_PAGE));

  if (charStatus) {
    charStatus.textContent = `已识别 ${chars.length} 个汉字 · 共 ${pageCount} 页 A4`;
  }

  if (!chars.length) {
    const note = document.createElement("p");
    note.className = "empty-note";
    note.textContent = "请在上方选择年级或输入汉字（1–24 个），每 12 行自动排成一页 A4 字帖。";
    pagesEl.appendChild(note);
    return;
  }

  const showPinyin = pinyinToggle.checked;
  const pys = showPinyin ? getPinyinSymbols(chars) : chars.map(() => "");
  const isMi = gridSelect.value === "mi";
  const color = colorSelect.value;
  const traceMode = traceSelect.value;

  const selectedOpt = gradeSelect.options[gradeSelect.selectedIndex];
  const isCustom = !defaultGradeText || (textInput.value || "").replace(/\s+/g, "") !== defaultGradeText;
  const sheetTitle =
    titleInput.value.trim() ||
    (isCustom ? "自定义练字字帖" : `${selectedOpt?.textContent || ""} · 生字练写`);

  for (let pIdx = 0; pIdx < pageCount; pIdx += 1) {
    const slice = chars.slice(pIdx * ROWS_PER_PAGE, (pIdx + 1) * ROWS_PER_PAGE);
    const sheet = document.createElement("article");
    sheet.className = "sheet";
    sheet.dataset.color = color;

    const header = document.createElement("div");
    header.className = "sheet-header";

    const h2 = document.createElement("h2");
    h2.className = "sheet-title";
    h2.textContent = sheetTitle;

    const meta = document.createElement("span");
    meta.className = "sheet-meta";
    meta.textContent = `姓名：________　日期：________　第 ${pIdx + 1} / ${pageCount} 页`;

    header.appendChild(h2);
    header.appendChild(meta);
    sheet.appendChild(header);

    const rowsWrap = document.createElement("div");
    rowsWrap.className = "copy-rows";
    slice.forEach((ch, idx) => {
      const globalIdx = pIdx * ROWS_PER_PAGE + idx;
      rowsWrap.appendChild(buildRow(ch, pys[globalIdx] || "", isMi, traceMode, showPinyin));
    });
    sheet.appendChild(rowsWrap);
    pagesEl.appendChild(sheet);
  }
}

async function init() {
  try {
    const res = await fetch("./data/copybook.json");
    grades = await res.json();
    clearElement(gradeSelect);
    grades.forEach((g, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = g.label;
      gradeSelect.appendChild(opt);
    });
    if (grades[0]) {
      defaultGradeText = Array.from(grades[0].sample).slice(0, 8).join("");
      textInput.value = defaultGradeText;
      titleInput.value = `${grades[0].label} · 生字练写`;
    }
  } catch {
    const opt = document.createElement("option");
    opt.value = "0";
    opt.textContent = "默认示例";
    gradeSelect.appendChild(opt);
    defaultGradeText = "天地人你我他春夏";
    textInput.value = defaultGradeText;
    titleInput.value = "基础汉字练写";
  }

  render();
}

gradeSelect.addEventListener("change", () => {
  const g = grades[Number(gradeSelect.value)];
  if (g) {
    defaultGradeText = Array.from(g.sample).slice(0, 8).join("");
    textInput.value = defaultGradeText;
    titleInput.value = `${g.label} · 生字练写`;
  }
  render();
});

[titleInput, textInput, gridSelect, colorSelect, traceSelect, pinyinToggle].forEach((el) => {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
});

printBtn.addEventListener("click", () => window.print());

init();
