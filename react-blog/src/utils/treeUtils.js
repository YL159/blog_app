import fileMap from '../data/fileMap.json';

// Recursively traverse all folder & files
function findFiles(node, func) {
  if (!node.folderName) {
    func(node);
    return;
  };

  for (const child of node.children) findFiles(child, func);
}


// Build url path mapping to file metadata object from folder tree
function buildPathMap() {
  const path_map = {};
  findFiles(fileMap, (file) => path_map[file.path] = file);
  return path_map;
}


// Get the top x latest updates or creations of each root folder
const LATEST = 8;

function topX(top=LATEST) {
  if (top <= 0) return {};

  const folderTop = {};
  for (const child of fileMap.children) {
    const files = [];
    findFiles(child, (file) => files.push(file));
    if (files.length == 0) continue;

    files.sort(dateCompare);
    folderTop[child.folderName] = files.slice(0, top);
  };

  return folderTop;
}

// sort compare, date new to old
function dateCompare(f1, f2) {
  const d1 = f1.updated ?? f1.created ?? "";
  const d2 = f2.updated ?? f2.created ?? "";
  return d1 < d2 ? 1 : d1 > d2 ? -1 : 0;
}


// Get the displayable name of folder or file
function getTitle(item) {
  if (item.folderName) {
    return item.folderName
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
  // console.log("getTitle: item = ", item)
  if (item.id) return `${item.id}. ${item.title}`;

  return item.title;
}


export { buildPathMap, topX, getTitle }