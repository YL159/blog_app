import { Box } from '@mui/material'

// Pre-defined InfoBar prop -> label mappings
const INLINE_PROPS = [
  {key: 'created', label: 'Created on'},
  {key: 'updated', label: 'Updated on'},
  {key: 'difficulty', label: 'LVL'},
  {key: 'words', label: 'Word count'},
  {key: 'time', label: 'Read minutes'},
];

const BLOCK_PROPS = [
  {key: 'tags', label: 'Topics'},
];


export default function InfoBar(props) {
  
  return (
    <>
      <Box sx={{display: 'flex', flexWrap: 'wrap', gap: '2em', rowGap: 0}}>
        {INLINE_PROPS.map(({key, label}) => 
            <PropItem key={key} label={label} value={props[key]}/>
          )}
      </Box>

      {BLOCK_PROPS.map(({key, label}) => 
          <PropItem key={key} label={label} value={props[key]}/>
        )}
    </>
  );
}


// Prop html wrapper
function PropItem({label, value}) {
  // if undefined, null or empty array, don't render
  if (value == null || value === "" || (Array.isArray(value) && value.length == 0))
    return null;

  return (
    <div className='tag-row'>
      <span>{label}:</span>
      {formatProp(value)}
    </div>
  );
}


// Transform prop into html tags by data type
function formatProp(prop) {
    // render Date object
  if (prop instanceof Date) {
    // gray-matter parse date as UTC date, already adjusted to local time zone
    // const offset = prop.getTimezoneOffset() * 60000;
    // const localDate = new Date(prop.getTime() + offset);
    return <span>{prop.toLocaleDateString()}</span>
  }

  // render list object
  if (Array.isArray(prop)) {
    return (
      <ul className='tag-list'>
        {prop.map((tag, index) => <li key={index}>{tag}</li>)}
      </ul>
    );
  }
  
  // render default string prop
  return <span>{String(prop)}</span>
}
