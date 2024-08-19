'use client';
// import modules
import React from 'react';
import Image from 'next/image';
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
  Chip,
  Pagination,
  PaginationItem
} from '@mui/material';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';

// import modules
import { TableCustomCellProps, TableProps } from './Table.types';

// import components
import TableHeader from './header';
import TableSearch from './search';

import { useAppDispatch } from '@/store';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/rootReducer';
import { updatePagination } from '@/store/slices/paginationSlice';

// define table custom cell
const TableCustomCell = (props: TableCustomCellProps) => {
  return (
    <React.Fragment>
      {props.headCell?.map((column, idx) => {
        if (column.label.toLowerCase() === 'action' && props.action) {
          if (props.item.in_progress) return;
          return (
            <TableCell align={column.align} key={column.label + props.item.id + idx} sx={{ paddingY: '8px' }}>
              {props.action(props.item.id || props.item.session_id)}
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
              {props.item.in_progress ? (
                <Chip label={'Uploading'} sx={{ background: '#6666' }} />
              ) : (
                <Chip
                  label={props.item[column.id] > 1 ? 'Bulk Upload' : 'Single Upload'}
                  sx={{ background: props.item[column.id] > 1 ? '#631370' : '#1F2C9B' }}
                />
              )}
            </TableCell>
          );
        }

        if (column.label.toLowerCase() === 'amount') {
          <TableCell
            align={column.align}
            key={column.label + idx + props.item.id}
            sx={{
              fontSize: '16px',
              paddingY: '8px'
            }}
          >
            {props.item[column.id]}
          </TableCell>;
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
              <Chip
                label={props.item[column.id]}
                sx={{
                  background:
                    props.item[column.id] === 'Accepted'
                      ? '#259420'
                      : props.item[column.id] === 'Rejected'
                        ? '#942020'
                        : props.item[column.id] === 'Received'
                          ? '#1F2C9B'
                          : '#BA8623'
                }}
              />
            </TableCell>
          );
        }

        if (column.label.toLowerCase() === 'destination') {
          return (
            <TableCell
              align={column.align}
              key={column.label + props.item.id + idx}
              sx={{
                fontSize: '16px',
                paddingY: '8px',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center'
              }}
            >
              <Image
                src={`/assets/icon/bank/${props.item[column.id].destination_bank.toLowerCase()}.png`}
                height={30}
                width={30}
                alt=""
                style={{ marginRight: '5px' }}
              />
              {props.item[column.id].destination_value}
            </TableCell>
          );
        }

        if (column.label.toLowerCase() === 'notes') {
          return (
            <TableCell
              align={column.align}
              key={column.label + idx + props.item.id}
              sx={{
                fontSize: '16px',
                paddingY: '8px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                wordBreak: 'break-word',
                maxWidth: '200px'
              }}
            >
              {props.item[column.id]}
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
  const dispatch = useAppDispatch();
  const { pagination, filter } = useSelector((state: RootState) => state);

  const handlePageChange = (event: React.ChangeEvent<unknown>, newPage: number) => {
    dispatch(
      updatePagination({
        ...pagination,
        currentPage: newPage
      })
    );
  };

  return (
    <Stack direction="column" alignItems="flex-start" justifyContent="center" gap={2}>
      {props.withFilter ? <TableSearch placeholder={props.placeholder} /> : <></>}
      <Box
        sx={{ padding: '0!important', width: '100%', display: 'table', tableLayout: 'fixed', overflow: 'scroll' }}
        className={'cardComponent'}
        mt={3}
      >
        <TableContainer>
          <Table>
            <TableHead sx={{ background: '#1A1A1A', borderBottom: '1px solid #FFFFFF1A' }}>
              <TableRow>
                {props.headCell?.map((item, idx) => <TableHeader key={'head' + item.id + idx} headCell={item} />)}
              </TableRow>
            </TableHead>
            <TableBody sx={{ minHeight: 640 }}>
              {!props.loading && props.tableData?.length > 0 ? (
                <>
                  {props.tableData?.map((item: any, idx: number) => (
                    <TableRow key={idx}>
                      <TableCustomCell
                        headCell={props.headCell}
                        item={item}
                        action={props.action ? props.action : undefined}
                      />
                    </TableRow>
                  ))}
                  {props.tableData.length < 15 ? (
                    <TableRow>
                      <TableCell colSpan={props.headCell.length}>
                        <Stack
                          alignItems="center"
                          justifyContent="center"
                          height={49 * (15 - props.tableData.length)}
                        ></Stack>
                      </TableCell>
                    </TableRow>
                  ) : (
                    <></>
                  )}
                </>
              ) : (
                <>
                  {props.loading ? (
                    <TableRow>
                      <TableCell colSpan={props.headCell.length}>
                        <Stack alignItems="center" justifyContent="center" height={640}>
                          <Image src={'/assets/gif/photos-frame.gif'} alt="Image" width={240} height={240} />
                          <Typography fontSize="20px">Loading...</Typography>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ) : (
                    <>
                      {(filter.query || filter.start_date || filter.end_date) && props.totalData === 0 ? (
                        <TableRow>
                          <TableCell colSpan={props.headCell.length}>
                            <Stack alignItems="center" justifyContent="center" height={640}>
                              <Image src={'/assets/gif/general-negative.gif'} alt="Image" width={240} height={240} />

                              <Typography fontSize="20px" fontWeight={600} mt={1} sx={{ color: 'white' }}>
                                Data not found
                              </Typography>
                              <Typography fontSize="16px" fontWeight={400} sx={{ textAlign: 'center' }}>
                                We couldn&apos;t find the data you&apos;re looking for
                              </Typography>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ) : (
                        <>
                          {props.type === 'content' ? (
                            <TableRow>
                              <TableCell colSpan={props.headCell.length}>
                                <Stack alignItems="center" justifyContent="center" height={640}>
                                  <Image src={'/assets/gif/photos-frame.gif'} alt="Image" width={240} height={240} />

                                  <Typography fontSize="20px" fontWeight={600} mt={2} sx={{ color: 'white' }}>
                                    No content available
                                  </Typography>
                                  <Typography fontSize="16px" fontWeight={400} sx={{ textAlign: 'center' }}>
                                    Once recorded, your data will paint the picture.
                                    <br />
                                    Start uploading some content now
                                  </Typography>
                                </Stack>
                              </TableCell>
                            </TableRow>
                          ) : (
                            <TableRow>
                              <TableCell colSpan={props.headCell.length}>
                                <Stack alignItems="center" justifyContent="center" height={640}>
                                  <Image src={'/assets/DataNotFound.png'} alt="Image" width={192} height={115} />

                                  <Typography fontSize="20px" fontWeight={600} mt={2} sx={{ color: 'white' }}>
                                    No data available
                                  </Typography>
                                  <Typography fontSize="16px" fontWeight={400} sx={{ textAlign: 'center' }}>
                                    Once recorded, your data will showed here.
                                  </Typography>
                                </Stack>
                              </TableCell>
                            </TableRow>
                          )}
                        </>
                      )}
                    </>
                  )}
                </>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {props.totalPage && props.totalPage > 0 && (
          <Stack flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'} px={5} py={1.5}>
            <Typography>
              Showing {props.tableData.length} of {props.totalData} Result
            </Typography>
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
          </Stack>
        )}
      </Box>
    </Stack>
  );
};

// export table component
export default TableComponent;
