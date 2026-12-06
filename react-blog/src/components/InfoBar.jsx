import { Box } from '@mui/material'

// Helper function, transform prop into html tags by data type
function formatProp(prop) {
  // render Date object
  if (prop instanceof Date) {
    // gray-matter parse date as UTC date, find offset in milliseconds
    const offset = prop.getTimezoneOffset() * 60000;
    const localDate = new Date(prop.getTime() + offset);
    return <span>{localDate.toLocaleDateString()}</span>
  }

  // render list object
  if (Array.isArray(prop)) {
    return (
      <ul className='tag-list'>
        {prop.map((tag, index) => <li key={index}>{tag}</li>)}
      </ul>
    );
  }
  
  // render simple string prop
  if (typeof prop === 'string') return <span>{prop}</span>

  // default
  return <span>{String(prop)}</span>
}


function renderProp(label, prop) {
  // if undefined, null or empty array, don't render
  if (prop == null || prop == "" || (Array.isArray(prop) && prop.length == 0)) return null;

  return (
    <div className='tag-row'>
      <span>{label}:</span>
      {formatProp(prop)}
    </div>
  )
}


export default function InfoBar({ tags, difficulty, created, modified }) {
  return (
    <>
    <Box sx={{display: 'flex', flexWrap: 'wrap', gap: '2em'}}>
      {renderProp("Created on", created)}
      {renderProp("Updated on", modified)}
      {renderProp("LVL", difficulty)}
    </Box>
    {renderProp("Topics", tags)}
    </>
  );
}
