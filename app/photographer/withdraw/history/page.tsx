'use client';
// import modules
import React from 'react';
import { Button, Container, Grid, Stack, Tab, Tabs } from '@mui/material';
import { ClockCounterClockwise, Money } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

// import components
import TableRequest from '@/components/pages/photographer/withdraw/tableRequest';
import ModalWithdraw from '@/components/pages/photographer/withdraw/modalWithdraw';

// import context
import { StoreContext } from '@/contexts/context';

// import interfaces
import { IWithdrawList } from '@/libs/interfaces/common';

// import services
import { withdrawListService } from '@/libs/services';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/rootReducer';

const WithdrawHistoryPage: React.FC = () => {
  const router = useRouter();
  const { filter, pagination } = useSelector((state: RootState) => state);

  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [openModal, setOpenModal] = React.useState<boolean>(false);
  const [value, setValue] = React.useState(1);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    router.push('/photographer/withdraw');
  };

  const [withdrawList, setWithdrawList] = React.useState<IWithdrawList>({
    data: [],
    page: 1,
    total: 0,
    lastPage: 0
  });

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  React.useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);

      const request = {
        page: pagination.currentPage.toString() || '1',
        query: filter.query || '',
        start_date: filter.start_date || '',
        end_date: filter.end_date || ''
      };

      const res = await withdrawListService(request, false);

      if (res.data?.withdrawList) {
        setWithdrawList(res.data.withdrawList);
      }
    };

    fetchData();
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, [pagination, filter]);

  return (
    <Container className="withPadding" maxWidth={false}>
      <Grid container>
        <Grid item xs={12} mt={6} mb={3}>
          <Stack flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'}>
            <h1>WITHDRAW HISTORY</h1>
            <Button
              variant="contained"
              sx={{
                borderRadius: '12px',
                textTransform: 'capitalize',
                fontSize: '16px',
                padding: '8px 24px'
              }}
              onClick={handleOpenModal}
            >
              Request Withdraw
            </Button>
          </Stack>
        </Grid>
        <Grid item xs={12} sx={{ borderBottom: '1px solid #FFFFFF33' }}>
          <Tabs value={value} onChange={handleChange}>
            <Tab icon={<Money size={24} />} iconPosition="start" label="ONGOING REQUEST" />
            <Tab icon={<ClockCounterClockwise size={24} />} iconPosition="start" label="HISTORY" />
          </Tabs>
        </Grid>
      </Grid>
      <Container className="contentWrapper" maxWidth={false} sx={{ p: '0 !important' }}>
        <TableRequest
          isLoading={isLoading}
          data={withdrawList.data}
          page={withdrawList.page}
          totalPage={withdrawList.lastPage}
          totalData={withdrawList.total}
        />
      </Container>
      <ModalWithdraw open={openModal} handleClose={handleCloseModal} />
    </Container>
  );
};

export default WithdrawHistoryPage;
