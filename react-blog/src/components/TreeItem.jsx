import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Box, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { getTitle } from '../utils/treeUtils.js';

// set # of folder items to display before adding scrollbar
const MAX_DISPLAY_ITEMS = 15;

const buttonSx = (lvl) => ({ pl: lvl * 1.5, py: '2px', borderRadius: 2 });

// File list item component
function FileItem({ node, lvl }) {
  const isActive = decodeURIComponent(useLocation().pathname) === node.path;

  return (
    <ListItem disablePadding>
      <ListItemButton 
        component={Link}
        to={node.path}
        className={`file-button ${isActive ? 'active' : ''}`}
        sx={buttonSx(lvl)}>
        <ListItemText className='file-txt' primary={getTitle(node)}/>
      </ListItemButton>
    </ListItem>
  )
};

// Recursive TreeItem for subfolder and file
export default function TreeItem({ node, lvl = 0 }) {
  const [isOpen, setIsOpen] = useState(lvl === 0);
  const isFolder = Array.isArray(node.children);
  
  if (!isFolder) {
    return <FileItem node={node} lvl={lvl}/>
  };

  // // Sort children sub-folders, assume no same level files & folders
  // // except _*.md or .*/, yet fileMap would skip them
  // const sortedChildre = useMemo(() => {
  //   if (!node.children?.[0]?.folderName) return node.children
  //   console.log(`sorting ${node.folderName} sub folders`);
  //   return [...node.children].sort((a, b) => 
  //     a.folderName.localeCompare(b.folderName, undefined, {sensitivity: 'base'}))
  // }, [node.children])
  
  const toggleOpen = () => setIsOpen((prev) => !prev);
  const folderDisplay = `${isOpen ? '📂' : '📁'} ${getTitle(node)}`;
  const needScroll = node.children.length > MAX_DISPLAY_ITEMS;

  return (
    <Box>
      <ListItemButton onClick={toggleOpen} sx={buttonSx(lvl)}>
        <ListItemText className='folder-txt' primary={folderDisplay} />
      </ListItemButton>

      {isOpen && node.children.length > 0 && (
        <Box sx={ needScroll ? { maxHeight: '50dvh', overflowY: 'auto'} : {}}>
          <List component="div" disablePadding>
            {node.children.map((child, idx) => (
              <TreeItem 
                key={child.folderName ?? child.title ?? idx}
                node={child}
                lvl={lvl + 1}/>
            ))}
          </List>
        </Box>
      )}
    </Box>
  );
}
