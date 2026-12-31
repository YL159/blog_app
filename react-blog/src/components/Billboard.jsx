import {Table, TableBody, TableCell, TableHead, TableRow} from '@mui/material';
import { Link } from 'react-router-dom';
import { getTitle } from '../utils/treeUtils';

export default function Billboard({ section, latest }) {
  // console.log(section, latest)
  const header = section.charAt(0).toUpperCase() + section.slice(1)

  const folders = (file) => {
    let parts = file.split('/').filter((x) => x)
    return parts.slice(1, -1).join('/')
  }

  const date = (value) => {
    if (value instanceof Date) return value.toLocalDateString()
    return value.toString()
  }
  
  // 2-col table template
  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell align="center" colSpan={3}>{header}</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {latest.map((item) => (
          <TableRow key={item.title}>
            <TableCell align="left">
              <Link to={item.path}>{getTitle(item)}</Link>
            </TableCell>

            <TableCell align="center" sx={{pl: 1, pr: 1}}>
              {folders(item.file)}
            </TableCell>

            <TableCell align="center" sx={{pl: 1, pr: 1, width: '7em'}}>
              {date(item.updated ?? item.created)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

