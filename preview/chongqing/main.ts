import places from "./places.json";
import skyline from "./skyline.svg?raw";

const element = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const tag = (kind: string, text = "") => {
  const node = document.createElement(kind);
  node.textContent = text;
  return node;
};
const action = (label: string, text: string, click: () => void) => {
  const button = document.createElement("button");
  button.textContent = text;
  button.ariaLabel = button.title = label;
  button.onclick = click;
  return button;
};
element("#art").innerHTML = skyline;
const key = "got.chongqing.v1";
const categories = ["全部", ...new Set(places.map((place) => place.category))];
const recommended = places.filter((p) =>
  ["liziba", "trail", "hongya"].includes(p.id),
);
let filter = categories[0];
let route = [...recommended];
try {
  const saved = JSON.parse(localStorage.getItem(key) ?? "null");
  if (Array.isArray(saved)) {
    route = Array.from(new Set(saved)).flatMap((id) =>
      places.filter((p) => p.id === id),
    );
  }
} catch {
  /* Storage may be unavailable in private browsing. */
}

function showPlaces() {
  const visible = places.filter(
    (p) => filter === categories[0] || p.category === filter,
  );
  element("#places").replaceChildren(
    ...visible.map((place) => {
      const index = route.indexOf(place);
      const row = tag("li");
      const info = tag("div");
      info.append(
        tag("strong", place.name),
        tag("small", place.category),
        tag("p", place.tip),
      );
      const button = action(
        (index < 0 ? "添加" : "移除") + place.name,
        index < 0 ? "＋" : "✓",
        () => {
          if (index < 0) route.push(place);
          else route.splice(index, 1);
          update();
          element<HTMLButtonElement>(`#place-${place.id}`).focus({
            preventScroll: true,
          });
        },
      );
      button.id = "place-" + place.id;
      button.setAttribute("aria-pressed", String(index >= 0));
      row.append(info, tag("span", place.minutes + " 分钟"), button);
      return row;
    }),
  );
}
for (const category of categories) {
  const tab = action(category, category, () => {
    filter = category;
    for (const other of document.querySelectorAll("nav button"))
      other.setAttribute("aria-pressed", String(other === tab));
    showPlaces();
  });
  tab.setAttribute("aria-pressed", String(category === filter));
  element("nav").append(tab);
}

function update() {
  showPlaces();
  const total = route.reduce((sum, p) => sum + p.minutes, 0);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  const duration =
    [hours && hours + " 小时", minutes && minutes + " 分钟"]
      .filter(Boolean)
      .join(" ") || "0 分钟";
  element("#count").textContent = String(route.length);
  element("#total").textContent = `${route.length} 站 · 预计停留 ${duration}`;
  element("#empty").hidden = route.length > 0;
  element<HTMLButtonElement>("#save").disabled = !route.length;
  element("ol").replaceChildren(
    ...route.map((place, i) => {
      const row = tag("li");
      const up = action("上移" + place.name, "↑", () => {
        [route[i - 1], route[i]] = [route[i], route[i - 1]];
        update();
      });
      up.disabled = i === 0;
      const remove = action("从路线移除" + place.name, "×", () => {
        route.splice(i, 1);
        update();
      });
      row.append(
        tag("strong", place.name),
        tag("span", place.minutes + " 分钟"),
        up,
        remove,
      );
      return row;
    }),
  );
  try {
    localStorage.setItem(key, JSON.stringify(route.map((p) => p.id)));
  } catch {
    /* In-memory mode. */
  }
}

element("#reset").onclick = () => {
  route = [...recommended];
  update();
};
element("#save").onclick = () => {
  const lines = [
    "山城漫游 · 重庆",
    element("#total").textContent,
    ...route.map(
      (p, i) => `\n${i + 1}. ${p.name}（${p.minutes} 分钟）\n${p.tip}`,
    ),
    "\n停留时长仅供参考，不含交通和排队时间。",
  ];
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\ufeff", lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    }),
  );
  link.download = "重庆漫游路线.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
update();
