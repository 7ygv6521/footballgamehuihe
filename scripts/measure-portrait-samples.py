"""Measure generated head cutouts for the preview; never alter image pixels."""

import json
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "src/portrait-preview/assets"
SOURCES = {
    "approved": ("head-angle-samples.png", 3, 1),
    "team0": ("head-team-0.png", 4, 4),
    "team1": ("head-team-1.png", 4, 4),
}


def alpha_count_in_column(image, x, top, bottom):
    return sum(value > 64 for value in image.crop((x, top, x + 1, bottom)).getdata())


def alpha_count_in_row(image, y, left, right):
    return sum(value > 64 for value in image.crop((left, y, right, y + 1)).getdata())


def split_source(path, columns, rows):
    image = Image.open(path).convert("RGBA").getchannel("A")
    width, height = image.size
    if rows == 1:
        x_edges = [[round(column * width / columns) for column in range(columns + 1)]]
        y_edges = [[0, height] for _ in range(columns)]
    else:
        x_edges = choose_x_edges(image, width, height, columns, rows)
        y_edges = choose_y_edges(image, width, height, columns, rows)

    entries = []
    for row in range(rows):
        for column in range(columns):
            left, right = x_edges[row][column:column + 2]
            top, bottom = y_edges[column][row:row + 2]
            cell = image.crop((left, top, right, bottom))
            box = cell.getbbox()
            if box is None:
                raise ValueError(f"Blank portrait: {path} row {row}, column {column}")
            sx, sy = left + box[0], top + box[1]
            sw, sh = box[2] - box[0], box[3] - box[1]
            jaw_y = max(sy, sy + sh - 16)
            jaw_row = image.crop((sx, jaw_y, sx + sw, jaw_y + 1))
            visible = [x for x, value in enumerate(jaw_row.getdata()) if value > 160]
            jaw_x = (min(visible) + max(visible)) / 2 if visible else sw / 2
            entries.append({
                "source": path.name,
                "sx": sx,
                "sy": sy,
                "sw": sw,
                "sh": sh,
                "anchorX": round(jaw_x / sw, 4),
                "anchorY": round((sh - 7) / sh, 4),
            })
    return entries


def choose_x_edges(image, width, height, columns, rows):
    x_edges = []
    for row in range(rows):
        top = round((row + 0.1) * height / rows)
        bottom = round((row + 0.9) * height / rows)
        edges = [0]
        for column in range(1, columns):
            center = round(column * width / columns)
            radius = round(width / columns * 0.14)
            edges.append(min(range(center - radius, center + radius + 1), key=lambda x: alpha_count_in_column(image, x, top, bottom)))
        edges.append(width)
        x_edges.append(edges)
    return x_edges


def choose_y_edges(image, width, height, columns, rows):
    y_edges = []
    for column in range(columns):
        left = round((column + 0.1) * width / columns)
        right = round((column + 0.9) * width / columns)
        edges = [0]
        for row in range(1, rows):
            center = round(row * height / rows)
            radius = round(height / rows * 0.14)
            edges.append(min(range(center - radius, center + radius + 1), key=lambda y: alpha_count_in_row(image, y, left, right)))
        edges.append(height)
        y_edges.append(edges)
    return y_edges


parts = {
    key: split_source(ASSETS / name, columns, rows)
    for key, (name, columns, rows) in SOURCES.items()
}
teams = []
for side in range(2):
    team = []
    for index in range(16):
        key, source_index = ("approved", {1: 1, 6: 0, 7: 2}[index]) if side == 0 and index in (1, 6, 7) else (f"team{side}", index)
        team.append(parts[key][source_index])
    teams.append(team)

output = ROOT / "src/portrait-preview/portrait-samples.json"
output.write_text(json.dumps({"teams": teams}, ensure_ascii=False, indent=2) + "\n")
for side, team in enumerate(teams):
    print("side", side, "heads", len(team), "crop widths", min(h["sw"] for h in team), max(h["sw"] for h in team))
print("wrote", output)
