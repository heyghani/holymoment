'use client';
// import modules
import React from 'react';
import { useRouter } from 'next/navigation';
import dayjs from 'dayjs';
import { IconButton } from '@mui/material';
import { CaretRight } from '@phosphor-icons/react';

// import components
import Table from '@/components/table';

// import interfaces
import { IHeadCell } from '@/components/table/Table.types';
import { IContentData } from '@/libs/interfaces/photographer';

// define header table
const headCells: IHeadCell[] = [
  {
    id: 'id',
    align: 'center',
    disablePadding: false,
    sort: false,
    label: 'ID'
  },
  {
    id: 'session_uploaded_at',
    align: 'left',
    disablePadding: false,
    sort: false,
    label: 'Upload Date'
  },
  {
    id: 'total_photos',
    align: 'left',
    disablePadding: false,
    sort: false,
    label: 'Method'
  },
  {
    id: 'total_photos',
    align: 'left',
    disablePadding: false,
    sort: false,
    label: 'Photos'
  },
  {
    id: 'location',
    align: 'left',
    disablePadding: false,
    sort: false,
    label: 'Location'
  },
  {
    id: 'photo_date',
    align: 'left',
    disablePadding: false,
    sort: false,
    label: 'Photo Date'
  },
  {
    id: 'action',
    align: 'center',
    disablePadding: false,
    sort: false,
    label: 'Action'
  }
];

interface TableContentProps {
  isLoading: boolean;
  data: IContentData[];
  page: number;
  totalPage: number;
  totalData: number;
}

// define table
const TableContent: React.FC<TableContentProps> = (props: TableContentProps) => {
  const router = useRouter();
  const listData = props.data?.map(value => {
    return {
      ...value,
      photo_date: dayjs(value.photo_date).format('ddd, DD MMMM YYYY'),
      session_uploaded_at: dayjs(value.session_uploaded_at).format('ddd, DD MMMM YYYY')
    };
  });

  // define action table
  const TableAction = (id: string) => {
    return (
      <IconButton onClick={() => router.push(`/photographer/content/${id}`)} color="primary">
        <CaretRight size={24} />
      </IconButton>
    );
  };

  return (
    <Table
      type="content"
      withFilter
      headCell={headCells}
      placeholder="Search ID or Photo Location"
      tableData={listData || []}
      page={props.page}
      totalPage={props.totalPage || 0}
      totalData={props.totalData || 0}
      title="Content Status"
      action={TableAction}
      loading={props.isLoading}
    />
  );
};

// export table
export default TableContent;
