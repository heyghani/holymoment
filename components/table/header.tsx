// import modules
import React from 'react';

// import MUI components
import TableCell, { SortDirection } from '@mui/material/TableCell';
import TableSortLabel from '@mui/material/TableSortLabel';

// import context
import { StoreContext } from '@/contexts/context';

// import components
import { TableHeaderProps } from './Table.types';

// define table header
const TableHeader: React.FC<TableHeaderProps> = (props: TableHeaderProps) => {
  const { headCell } = props;

  const { state, actions } = React.useContext(StoreContext);

  return (
    <TableCell
      key={headCell.id + headCell.label}
      align={headCell.align}
      padding={headCell.disablePadding ? 'none' : 'normal'}
      sx={{ fontSize: '16px', fontWeight: '600', paddingY: '25px' }}
    >
      {headCell.sort ? (
        <TableSortLabel key={headCell.id + headCell.label} sx={{ fill: 'white' }}>
          {headCell.label.toLowerCase() === 'action' ? '' : headCell.label}
        </TableSortLabel>
      ) : (
        <>{headCell.label.toLowerCase() === 'action' ? '' : headCell.label}</>
      )}
    </TableCell>
  );
};

// export table header
export default TableHeader;
