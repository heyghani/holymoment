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

  const handleRequestSort = (event: React.MouseEvent<unknown>, property: string) => {
    const isAsc = state.filter.column === property && (state.filter.direction === 'ASC' || !state.filter.direction);
    actions.UPDATE_FILTER({
      ...state.filter,
      column: property,
      direction: isAsc ? 'DESC' : 'ASC'
    });
  };

  return (
    <TableCell
      key={headCell.id + headCell.label}
      align={headCell.align}
      padding={headCell.disablePadding ? 'none' : 'normal'}
      sortDirection={
        state.filter.column === headCell.id
          ? (state.filter.direction?.toLowerCase() as SortDirection) || undefined
          : false
      }
      sx={{ fontSize: '16px', fontWeight: '600', paddingY: '25px' }}
    >
      {headCell.sort ? (
        <TableSortLabel
          active={state.filter.column === headCell.id}
          direction={
            state.filter.column === headCell.id
              ? (state.filter.direction?.toLowerCase() as SortDirection) || undefined
              : 'asc'
          }
          onClick={e => handleRequestSort(e, headCell.id)}
          key={headCell.id + headCell.label}
          sx={{ fill: 'white' }}
        >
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
