from pathlib import Path
import re
from leetcode_query import query_leet
from datetime import datetime, timezone, timedelta

'''
Convert PROBLEM_DIR structured .py files to MARKDOWN_DIR .md files

Input .py file format:
1. Starts with multi-line comment + newline, like here.
2. Then 1st line is problem title:
    Leetcode problem:   "leetcode [copy problem title]"
    Other platform:     "platform: [copy problem title]"
    Customized:         "[problem title]"
3. Descriptions or thoughts about the topic.
4. Optional code section after comment section.

Output .md file format:
1. Front matter (--- wrapped attributes) receives at least:
    [title: str, title_slug: str, created: Y-m-d date, updated: Y-m-d date]
2. Descriptions or thoughts.
3. Python code block.
'''

# .py input dir
PROBLEM_DIR = Path('./problems')
# .md output dir
MARKDOWN_DIR = Path('./react-blog/public/problems')
# local hour difference against UTC
ZONE = -5


# Scan ./problems/ for any unrecorded or modified .py files, and convert to .md
def scan_py_files(source: Path, dest: Path) -> None:
    dest.mkdir(parents=True, exist_ok=True)

    count = 0
    for py_file in source.glob('*.py'):
        md_file = dest / py_file.with_suffix('.md').name
        if not md_file.exists() or py_file.stat().st_mtime > md_file.stat().st_mtime:
            count += 1
            # print(f'Converting {py_file.name} to {md_file.name}')
            convert_py_to_md(py_file, md_file)
    print(f'\nConverted {count} .py files to .md files in {dest}')

    # recursively scan subfolder py files
    for folder in source.glob('[!._]*/'):
        scan_py_files(folder, dest / folder.name)


# Convert .py file to .md file, guarantee attr "title", "title_slug", "created"
def convert_py_to_md(py_file: Path, md_file: Path) -> None:
    source = info = ''

    with open(py_file, 'r') as f:
        book = {}
        _, front, code = f.read().split("'''\n", 2)
        topic, description = front.split('\n', 1)
        book["topic"] = topic.strip()

        # "created" "updated" time stamp depend on local .py file stat
        birth = py_file.stat().st_birthtime
        modify = py_file.stat().st_mtime
        zone = timezone(timedelta(hours=ZONE))
        book["created"] = datetime.fromtimestamp(birth, zone).strftime("%Y-%m-%d")
        book["updated"] = datetime.fromtimestamp(modify, zone).strftime("%Y-%m-%d")

        # case Leetcode problems
        if topic.lower().startswith('leetcode'):
            info, source = leetcode_info(book)
        # case other platform
        elif ':' in topic:
            info, source = other_info(book)
        # case custom problems
        else:
            info, source = custom_info(book)
        
        # escape line start '#' in description to avoid markdown header
        description = re.sub(r"^(\s*)#", r"\1\\#", description, flags=re.MULTILINE)
        # escape ~ to avoid markdown strike-thru
        description = description.replace('~', r'\~')
        # escape * to avoid markdown italian
        description = description.replace('*', r'\*')

        # keep original code block
        code_md = f'```python\n{code.strip()}\n```'
    
    with open(md_file, 'w') as f:
        source_line = f'{source}\n\n' if source else ''
        f.write(f'{info}{source_line}{description}\n{code_md}\n')


# Formated .md front matter
def format_info(kwargs: dict) -> str:
    attributes = []
    for k, v in kwargs.items():
        if isinstance(v, str):
            v = v.replace(": ", " - ")
        attributes.append(f"{k}: {v}")
    front = [
        "---",
        *attributes,
        "---\n",
    ]
    return "\n".join(front)


# Parse & retrieve Leetcode problem metadata
def leetcode_info(book: dict) -> tuple:
    title = re.match(r'[\w\s]*\d+\.(.+)', book["topic"]).groups()[0].strip()
    book["title"] = title
    
    # remove non alphamuneric chars, and reduce consecutive '-'
    clean_title = re.sub(r'[^\w\s-]', '', title.lower())
    title_slug = re.sub(r'[-\s]+', '-', clean_title)

    q_data = query_leet(title_slug)
    book["title_slug"] = title_slug
    book["id"] = q_data.id
    book["tags"] = q_data.tags
    book["difficulty"] = q_data.difficulty
    source = f'[{book["topic"]}]({q_data.url})'
    
    return format_info(book), source


# Parse other platform problems
def other_info(book: dict) -> tuple:
    source, title = re.match(r'(\w+):(.+)', book["topic"]).groups()
    title = title.strip()
    book["title"] = title
    book["title_slug"] = title.lower().replace(' ', '-')

    return format_info(book), source


# Parse customized problems
def custom_info(book: dict) -> tuple:
    title = book["topic"].strip()
    book["title"] = title
    book["title_slug"] = title.lower().replace(' ', '-')
    return format_info(book), ''


if __name__ == '__main__':

    scan_py_files(PROBLEM_DIR, MARKDOWN_DIR)

    # convert_py_to_md(PROBLEM_DIR / 'Leetcode' / '84_Largest_Rectangle_Histo.py', MARKDOWN_DIR / "Leetcode" / '84_Largest_Rectangle_Histo.md')
    # convert_py_to_md(PROBLEM_DIR / 'Leetcode' / '1493_Longest_Subarray_1_Del.py', MARKDOWN_DIR / "Leetcode" / '1493_Longest_Subarray_1_Del.md')
    # convert_py_to_md(PROBLEM_DIR / 'Leetcode' / '72_Edit_Distance.py', MARKDOWN_DIR / "Leetcode" / '72_Edit_Distance.md')

