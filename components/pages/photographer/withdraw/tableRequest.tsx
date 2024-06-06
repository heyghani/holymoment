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
import { IWithdrawData } from '@/libs/interfaces/photographer';

// import utils
import { formatPrice } from '@/utils/convertNumber';

// define header table
const headCells: IHeadCell[] = [
  {
    id: 'no',
    align: 'center',
    disablePadding: false,
    sort: false,
    label: 'No'
  },
  {
    id: 'request_date',
    align: 'left',
    disablePadding: false,
    sort: false,
    label: 'Request Date'
  },
  {
    id: 'status',
    align: 'left',
    disablePadding: false,
    sort: false,
    label: 'Status'
  },
  {
    id: 'req_amount',
    align: 'left',
    disablePadding: false,
    sort: false,
    label: 'Amount'
  },
  {
    id: 'destination',
    align: 'left',
    disablePadding: false,
    sort: false,
    label: 'Destination'
  },
  {
    id: 'notes',
    align: 'left',
    disablePadding: false,
    sort: false,
    label: 'Notes'
  }
];

interface TableContentProps {
  isLoading: boolean;
  data: IWithdrawData[];
  page: number;
  totalPage: number;
  totalData: number;
}

// define table
const TableRequest: React.FC<TableContentProps> = (props: TableContentProps) => {
  const router = useRouter();
  const listData = props.data?.map((value, index) => {
    return {
      ...value,
      no: index + 1 + (props.page - 1) * 10,
      request_date: dayjs(value.requested_at).format('ddd, DD MMMM YYYY'),
      req_amount: `Rp${formatPrice(value.payout_request.toString(), ',')}`,
      destination: {
        destination_value: value.destination_value,
        destination_bank: value.destination_bank
      },
      notes: 'lorem ipsum dolor amet'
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
      type="withdraw"
      withFilter={false}
      headCell={headCells}
      placeholder="Search ID or Photo Location"
      tableData={listData || []}
      page={props.page}
      totalPage={props.totalPage || 0}
      totalData={props.totalData || 0}
      title="Withdraw Status"
      action={TableAction}
      loading={props.isLoading}
    />
  );
};

// export table
export default TableRequest;
