#!/usr/bin/env python3
"""Generate css/tokens.css from tokens.json (W3C DTCG design token format).

Run after editing tokens.json:
    python3 scripts/build-tokens.py
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOKENS_JSON = ROOT / "tokens.json"
TOKENS_CSS = ROOT / "css" / "tokens.css"

ALIAS_RE = re.compile(r"^\{([^}]+)\}$")


def is_token(node):
    return isinstance(node, dict) and "$value" in node


def walk_tokens(node, path=()):
    """Yield (path_tuple, token_dict) for every leaf token in the tree."""
    if is_token(node):
        yield path, node
        return
    if isinstance(node, dict):
        for key, child in node.items():
            if key.startswith("$"):
                continue
            yield from walk_tokens(child, path + (key,))


def resolve(path, token, by_path):
    value = token["$value"]
    match = ALIAS_RE.match(value) if isinstance(value, str) else None
    if match:
        ref_path = tuple(match.group(1).split("."))
        ref_token = by_path[ref_path]
        ref_css_var = ref_token["$extensions"]["com.meragaar.cssVar"]
        return f"var(--{ref_css_var})"
    return value


def main():
    data = json.loads(TOKENS_JSON.read_text())
    by_path = dict(walk_tokens(data))

    def line(path, token):
        css_var = token["$extensions"]["com.meragaar.cssVar"]
        value = resolve(path, token, by_path)
        comment = f" /* {token['$description']} */" if "$description" in token else ""
        return f"  --{css_var}: {value};{comment}"

    space = [line(p, t) for p, t in walk_tokens(data["space"], ("space",))]
    font_size = [line(p, t) for p, t in walk_tokens(data["font"]["size"], ("font", "size"))]
    grey = [line(p, t) for p, t in walk_tokens(data["color"]["grey"], ("color", "grey"))]
    brand = [line(p, t) for p, t in walk_tokens(data["color"]["brand"], ("color", "brand"))]
    light = [line(p, t) for p, t in walk_tokens(data["color"]["theme"]["light"], ("color", "theme", "light"))]
    dark = [line(p, t) for p, t in walk_tokens(data["color"]["theme"]["dark"], ("color", "theme", "dark"))]
    breakpoint = [line(p, t) for p, t in walk_tokens(data["breakpoint"], ("breakpoint",))]
    grid_sm = [line(p, t) for p, t in walk_tokens(data["grid"]["sm"], ("grid", "sm"))]
    grid_md = [line(p, t) for p, t in walk_tokens(data["grid"]["md"], ("grid", "md"))]
    grid_lg = [line(p, t) for p, t in walk_tokens(data["grid"]["lg"], ("grid", "lg"))]

    breakpoint_desc = data["breakpoint"].get("$description")
    grey_desc = data["color"]["grey"].get("$description")
    brand_desc = data["color"]["brand"].get("$description")
    light_desc = data["color"]["theme"]["light"].get("$description")
    dark_desc = data["color"]["theme"]["dark"].get("$description")
    grid_sm_desc = data["grid"]["sm"].get("$description")
    grid_md_desc = data["grid"]["md"].get("$description")
    grid_lg_desc = data["grid"]["lg"].get("$description")

    out = []
    out.append("/* Generated from tokens.json (W3C DTCG format) — do not edit directly. */")
    out.append("/* Run: python3 scripts/build-tokens.py */")
    out.append(":root {")
    out.extend(space)
    out.append("")
    out.extend(font_size)
    out.append("")
    out.append(f"  /* {grey_desc} */")
    out.extend(grey)
    out.append("")
    out.append(f"  /* {brand_desc} */")
    out.extend(brand)
    out.append("")
    out.append(f"  /* {light_desc} */")
    out.extend(light)
    out.append("")
    out.append(f"  /* {breakpoint_desc} */")
    out.extend(breakpoint)
    out.append("")
    out.append(f"  /* {grid_sm_desc} */")
    out.extend(grid_sm)
    out.append("")
    out.append(f"  /* {grid_md_desc} */")
    out.extend(grid_md)
    out.append("")
    out.append(f"  /* {grid_lg_desc} */")
    out.extend(grid_lg)
    out.append("}")
    out.append("")
    out.append(f"/* {dark_desc} */")
    out.append('html[data-theme="dark"] {')
    out.extend(dark)
    out.append("}")
    out.append("")

    TOKENS_CSS.write_text("\n".join(out))
    print(f"Wrote {TOKENS_CSS.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
