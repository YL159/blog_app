from pathlib import Path
import json
import re
from math import ceil

MARKDOWN_DIR = Path('./react-blog/public/')
PUBLIC_DIR = Path('./react-blog/public/')

# building file meta can be delayed to git action for static website
FILE_META = Path('./react-blog/src/data/fileMap.json')
META = json.loads(FILE_META.read_text(encoding='utf-8')) if FILE_META.exists() else {}

# Reading speed per minute
WPM_EN = 200
CPM_ZH = 300


# recursively traverse markdown dir
# create dict with folder/file structure
def recur_files(root: Path, children: list) -> None:
    has_id = None
    folder_path = root.relative_to(PUBLIC_DIR).as_posix()

    # file name starts with "_" will be hidden in file tree
    for md_file in root.glob('[!_]*.md'):
        info = file_prop(md_file)
        info["path"] = f"/{folder_path}/{info['title_slug']}"
        if "id" in info:
            info['id'] = int(info['id'])
        if has_id is None:
            has_id = "id" in info
        children.append(info)

    # sort children files by id increase or updated time decrease
    if has_id is True:
        children.sort(key=lambda d: d.get("id", 0))
    elif has_id is False:
        children.sort(key=lambda d: d.get("updated", d['created']), reverse=True)

    # recur on sub folder
    for folder in sorted(root.glob('*/')):
        if folder.name.startswith(('_', '.')):
            continue
        sub_tree = {
            "folderName": folder.name,
            "children": []
        }
        children.append(sub_tree)
        recur_files(folder, sub_tree['children'])


# record .md file front matter as dict
# guarantees "title", "title_slug" & "file" property
def file_prop(path: Path) -> dict:
    info = {}
    content = path.read_text(encoding='utf-8')
    # print(f"processing {path}...")
    # front matter extract
    if content.startswith("---"):
        _, front, content = content.split("---", 2)
        for line in front.splitlines():
            if ":" not in line:
                continue
            tag, value = [s.strip(' "') for s in line.split(":", 1)]
            info[tag] = value

    if "```" in content:
        content, _ = content.split("```", 1)

    # read time extract
    count, minutes = read_time(content)
    info["words"] = count
    info["time"] = minutes

    # if no title, create from file name stem
    if "title" not in info:
        print(f'! {path.relative_to(PUBLIC_DIR)} has no "title" property')
        info["title"] = path.stem
        print(f'  using file name {info["title"]} as title')
    
    # title slug derives from title, ready for url slug
    if "title_slug" not in info:
        info["title_slug"] = info["title"].lower().replace(' ', '-')

    # file path relative to public dir, ready for front end fetch
    info["file"] = f"/{path.relative_to(PUBLIC_DIR).as_posix()}"
    return info


# Estimate text length (round to mult of 10) & read time
def read_time(text: str) -> tuple:
    eng_words = sum(1 for _ in re.finditer(r"[A-Za-z'_]+", text))
    cn_chars = sum(1 for _ in re.finditer(r"[\u4e00-\u9fff]", text))
    minutes = eng_words / WPM_EN + cn_chars / CPM_ZH

    return round((eng_words + cn_chars)/10)*10, ceil(minutes)


if __name__ == "__main__":
    folder_tree = {
        "folderName": "Tiny Glade",
        "children": []
    }
    recur_files(MARKDOWN_DIR, folder_tree["children"])

    FILE_META.write_text(json.dumps(folder_tree, ensure_ascii=False, indent=2), encoding='utf-8')
