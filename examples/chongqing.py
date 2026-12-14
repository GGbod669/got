"""Edit PLACES, then run python3 examples/chongqing.py to rebuild the web data."""

import json
from pathlib import Path

OUTPUT = Path(__file__).resolve().parents[1] / "preview/chongqing/places.json"

# Stable ID, name, theme, suggested time in minutes, one-line guide.
PLACES = [
    ("liziba", "李子坝", "山城交通", 30, "去观景平台，等一列单轨穿楼而过。"),
    ("trail", "山城步道", "街巷漫步", 75, "沿石梯慢慢走，透过老城墙看长江。"),
    ("cable", "长江索道", "山城交通", 45, "从新华路出发，换个角度看两岸楼群。"),
    ("lane", "龙门浩老街", "街巷漫步", 60, "在青砖小路上散步，找一处看桥的露台。"),
    ("quay", "朝天门", "两江夜色", 40, "傍晚到江边，看嘉陵江汇入长江。"),
    ("hongya", "洪崖洞", "两江夜色", 60, "入夜后从江边回望层层亮起的吊脚楼。"),
]


def build_places():
    records = []
    seen = set()
    for key, name, category, minutes, tip in PLACES:
        if key in seen or not key or not name or not category or minutes <= 0:
            raise ValueError(f"检查景点编号、名称、分类和停留时间：{key}")
        seen.add(key)
        records.append(dict(id=key, name=name, category=category, minutes=minutes, tip=tip))
    return records


if __name__ == "__main__":
    places = build_places()
    OUTPUT.write_text(json.dumps(places, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"已生成 {len(places)} 个地点，建议停留合计 {sum(p['minutes'] for p in places)} 分钟。")
