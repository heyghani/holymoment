'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import dayjs from 'dayjs';
import {
  Box,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  Stack,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Chip,
  Grid,
  Pagination,
  PaginationItem
} from '@mui/material';
import { CaretLeft, CaretRight, MagnifyingGlass } from '@phosphor-icons/react';
import ReactDatePicker from 'react-datepicker';

// import modules
import { TableCustomCellProps, TableFilterProps, TableProps } from './Table.types';

// import components
import TableHeader from './header';

// import contexts
import { StoreContext } from '@/contexts/context';

// define table search
const TableSearch = (props: TableFilterProps) => {
  const { state, actions } = React.useContext(StoreContext);
  const [dateRange, setDateRange] = React.useState<[Date | null, Date | null]>([null, null]);
  const [start_date, end_date] = dateRange;

  const handleChangeQuery = (event: any) => {
    if (event.key == 'Enter') {
      actions.UPDATE_FILTER({
        ...state.filter,
        query: event.target.value
      });
      actions.UPDATE_PAGINATION({
        ...state.pagination,
        currentPage: 1
      });
    }
  };

  const handleChangeDate = (event: any) => {
    actions.UPDATE_FILTER({
      ...state.filter,
      start_date: start_date ? dayjs(start_date).format('YYYY-MM-DD') : '',
      end_date: end_date ? dayjs(end_date).format('YYYY-MM-DD') : ''
    });
    actions.UPDATE_PAGINATION({
      ...state.pagination,
      currentPage: 1
    });
  };

  return (
    <Box sx={{ width: '100%', mt: 3 }}>
      <Grid container spacing={3} alignItems={'center'}>
        <Grid item xs={8}>
          <TextField
            type="search"
            onKeyDown={handleChangeQuery}
            placeholder={props.placeholder}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MagnifyingGlass size={24} />
                </InputAdornment>
              ),
              sx: {
                borderRadius: '12px'
              }
            }}
            fullWidth
            inputProps={{
              sx: {
                padding: '8px',
                fontSize: '16px',
                fontFamily: 'inherit',
                fontWeight: '400',
                color: 'white',
                '&:placeholder': {
                  color: '#8D8D8D',
                  fontWeight: '500',
                  opacity: '1'
                },

                '&[type=number]': {
                  MozAppearance: 'textfield'
                },

                '&::-webkit-outer-spin-button': {
                  WebkitAppearance: 'none',
                  margin: 0
                },
                '&::-webkit-inner-spin-button': {
                  WebkitAppearance: 'none',
                  margin: 0
                },
                '::-webkit-calendar-picker-indicator': {
                  filter: 'invert(63%) sepia(81%) saturate(3944%) hue-rotate(166deg) brightness(108%) contrast(110%)'
                }
              }
            }}
          />
        </Grid>
        <Grid item xs={2}>
          <div className="custom-date-picker">
            <ReactDatePicker
              selectsRange={true}
              startDate={start_date}
              endDate={end_date}
              onChange={update => {
                setDateRange(update);
              }}
              isClearable={true}
              placeholderText="Upload Date"
            />
          </div>
        </Grid>
        <Grid item xs={2}>
          <Box>
            <Button
              color="primary"
              variant="contained"
              onClick={handleChangeDate}
              sx={{ borderRadius: '12px', textTransform: 'capitalize', fontSize: '16px' }}
              fullWidth
            >
              Search
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

// define table custom cell
const TableCustomCell = (props: TableCustomCellProps) => {
  return (
    <React.Fragment>
      {props.headCell?.map((column, idx) => {
        if (column.label.toLowerCase() === 'action' && props.action) {
          return (
            <TableCell align={column.align} key={column.label + props.item.id + idx} sx={{ paddingY: '8px' }}>
              {props.action(props.item.uuid || props.item.session_id)}
            </TableCell>
          );
        }

        if (column.label.toLowerCase() === 'method') {
          return (
            <TableCell
              align={column.align}
              key={column.label + props.item.id + idx}
              sx={{
                fontSize: '16px',
                paddingY: '8px'
              }}
            >
              <Chip
                label={props.item[column.id] > 1 ? 'Bulk Upload' : 'Single Upload'}
                sx={{ background: props.item[column.id] > 1 ? '#631370' : '#1F2C9B' }}
              />
            </TableCell>
          );
        }

        if (column.label.toLowerCase() === 'status') {
          return (
            <TableCell
              align={column.align}
              key={column.label + props.item.id + idx}
              sx={{
                fontSize: '16px',
                paddingY: '8px'
              }}
            >
              <Chip label={props.item[column.id]} />
            </TableCell>
          );
        }

        return (
          <TableCell
            align={column.align}
            key={column.label + idx + props.item.id}
            sx={{
              fontSize: '16px',
              paddingY: '8px'
            }}
          >
            {props.item[column.id]}
          </TableCell>
        );
      })}
    </React.Fragment>
  );
};

// define table component
const TableComponent: React.FC<TableProps> = (props: TableProps) => {
  const { state, actions } = React.useContext(StoreContext);

  const handlePageChange = (event: React.ChangeEvent<unknown>, newPage: number) => {
    actions.UPDATE_PAGINATION({
      ...state.pagination,
      currentPage: newPage
    });
  };

  const handleSearch = (event: any) => {
    if (event.key == 'Enter') {
      actions.UPDATE_FILTER({
        ...state.filter,
        query: event.target.value
      });
      actions.UPDATE_PAGINATION({
        ...state.pagination,
        currentPage: 1
      });
    }
  };

  return (
    <Stack direction="column" alignItems="flex-start" justifyContent="center" gap={2}>
      <TableSearch placeholder={props.placeholder} />
      <Box
        sx={{ padding: '0!important', width: '100%', display: 'table', tableLayout: 'fixed', overflow: 'scroll' }}
        className={'cardComponent'}
      >
        <TableContainer>
          <Table>
            <TableHead sx={{ background: '#1A1A1A', borderBottom: '1px solid #FFFFFF1A' }}>
              <TableRow>
                {props.headCell?.map((item, idx) => <TableHeader key={'head' + item.id + idx} headCell={item} />)}
              </TableRow>
            </TableHead>
            <TableBody>
              {props.tableData?.length > 0 ? (
                props.tableData?.map((item: any, idx: number) => (
                  <TableRow key={idx}>
                    <TableCustomCell
                      headCell={props.headCell}
                      item={item}
                      action={props.action ? props.action : undefined}
                    />
                  </TableRow>
                ))
              ) : (
                <>
                  {props.loading ? (
                    <TableRow>
                      <TableCell colSpan={props.headCell.length}>
                        <Stack alignItems="center" justifyContent="center" height={640}>
                          <Typography fontSize="20px">Loading...</Typography>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ) : (
                    <TableRow>
                      <TableCell colSpan={props.headCell.length}>
                        <Stack alignItems="center" justifyContent="center" height={640}>
                          <Typography fontSize="20px" fontWeight={600} mt={2}>
                            No Data Available
                          </Typography>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  )}
                </>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Stack flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'} px={5} py={1.5}>
          <Typography>
            Showing {props.tableData.length} of {props.totalData} Result
          </Typography>
          {props.totalPage && props.totalPage > 0 && (
            <Pagination
              color="primary"
              count={props.totalPage}
              page={props.page}
              onChange={handlePageChange}
              sx={{
                '.MuiPaginationItem-root': {
                  color: 'white',
                  '&.Mui-selected': {
                    background: '#FFC90D',
                    color: 'black'
                  }
                }
              }}
              renderItem={item => (
                <PaginationItem
                  {...item}
                  components={{
                    next: CaretRight,
                    previous: CaretLeft
                  }}
                />
              )}
            />
          )}
        </Stack>
      </Box>
    </Stack>
  );
};

// export table component
export default TableComponent;
