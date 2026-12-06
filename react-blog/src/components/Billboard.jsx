import {Table, TableBody, TableCell, TableHead, TableRow} from '@mui/material';
import { Link } from 'react-router-dom';

export default function Billboard({ section, latest }) {
  // console.log(section, latest)
  const header = section.charAt(0).toUpperCase() + section.slice(1)
  
  // 2-col table template
  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell align="center" colSpan={2}>{header}</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {latest.map((item) => (
          <TableRow key={item.title}>
            <TableCell align="left">
              <Link to={item.path}>
                {item?.id && `${item.id}. `}{item.title}
              </Link>
            </TableCell>
            <TableCell align="center" sx={{pl: 1, pr: 1, width: '7em'}}>
              {item.updated ?? item.created}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

