import { marked } from "marked";
import DOMPurify from "dompurify";
import guide from "./start.md?raw";

const element = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const view = element("#view");
const nav = element("nav");
const pick = element<HTMLInputElement>("#pick");
const toggle = element("#toggle");
const files = [new File([guide], "start.md", { type: "text/markdown" })];
let current = 0;
let source = false;
let activeURL = "";
let revision = 0;

function displayText(text: string) {
  const pre = document.createElement("pre");
  pre.textContent = text;
  view.replaceChildren(pre);
}

function displayMedia(file: File, type: string) {
  activeURL = URL.createObjectURL(file);
  const media = document.createElement(type);
  if (media instanceof HTMLMediaElement) media.controls = true;
  if (media instanceof HTMLImageElement) media.alt = file.name;
  media.title = file.name;
  media.setAttribute("src", activeURL);
  media.onerror = () => {
    if (view.contains(media)) view.textContent = "浏览器无法显示此格式。";
  };
  view.replaceChildren(media);
}

async function render() {
  const ticket = ++revision;
  if (activeURL) URL.revokeObjectURL(activeURL);
  activeURL = "";
  const file = files[current];
  const ext = file.name.split(".").pop()!.toLowerCase();
  const markdown = ["md", "markdown"].includes(ext);
  const html = ["htm", "html"].includes(ext);
  const rich = markdown || html || ext === "json";
  element("#name").textContent = file.name;
  element("#size").textContent =
    file.size < 1024 ? file.size + " B" : (file.size / 1024).toFixed(1) + " KB";
  toggle.hidden = !rich;
  toggle.textContent = source ? "查看预览" : "查看源码";
  view.replaceChildren();
  view.scrollTop = 0;
  if (ext === "pdf") return displayMedia(file, "iframe");
  for (const type of ["image", "audio", "video"]) {
    if (file.type.startsWith(type + "/"))
      return displayMedia(file, type === "image" ? "img" : type);
  }
  if (file.size > 2 * 1024 * 1024)
    return displayText("文本预览上限为 2 MB，请使用编辑器打开此文件。");
  try {
    const text = await file.text();
    if (ticket !== revision) return;
    if (text.includes("\0")) return displayText("不支持此二进制文件格式。");
    if (source || !rich) return displayText(text);
    if (ext === "json") {
      try {
        return displayText(JSON.stringify(JSON.parse(text), null, 2));
      } catch {
        return displayText("JSON 格式有误，以下是原文。\n\n" + text);
      }
    }
    if (markdown) {
      const article = document.createElement("article");
      article.innerHTML = DOMPurify.sanitize(
        marked.parse(text, { async: false }),
        {
          USE_PROFILES: { html: true },
          FORBID_TAGS: [
            "img",
            "video",
            "audio",
            "source",
            "style",
            "form",
            "input",
            "button",
          ],
          FORBID_ATTR: ["style", "src", "srcset", "background", "id", "name"],
        },
      );
      view.append(article);
    } else {
      const frame = document.createElement("iframe");
      frame.title = file.name;
      frame.setAttribute("sandbox", "");
      frame.srcdoc =
        "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; img-src data:; style-src 'unsafe-inline'\">" +
        DOMPurify.sanitize(text, {
          WHOLE_DOCUMENT: true,
          FORBID_TAGS: ["meta", "base"],
        });
      view.append(frame);
    }
  } catch {
    if (ticket === revision) displayText("读取失败，请重新选择文件。");
  }
}

function select(index: number) {
  current = index;
  source = false;
  nav.replaceChildren(
    ...files.map((file, i) => {
      const button = document.createElement("button");
      button.textContent = file.name;
      button.title = file.name;
      button.setAttribute("aria-current", String(i === current));
      button.onclick = () => select(i);
      return button;
    }),
  );
  void render();
}
function openFiles(list: FileList | null) {
  if (!list?.length) return;
  const index = files.length;
  files.push(...list);
  select(index);
}
element("#add").onclick = () => pick.click();
pick.onchange = () => {
  openFiles(pick.files);
  pick.value = "";
};
toggle.onclick = () => {
  source = !source;
  void render();
};
window.ondragover = (event) => event.preventDefault();
window.ondrop = (event) => {
  event.preventDefault();
  openFiles(event.dataTransfer?.files ?? null);
};
select(0);
