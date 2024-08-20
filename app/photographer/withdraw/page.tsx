'use client';
// import modules
import React from 'react';
import dayjs from 'dayjs';
import { Box, Button, Container, Grid, Stack, Tab, Tabs, Typography } from '@mui/material';
import { ClockCounterClockwise, Money, Info } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

// import components
import TableRequest from '@/components/pages/photographer/withdraw/tableRequest';
import ModalWithdraw from '@/components/pages/photographer/withdraw/modalWithdraw';

// import interfaces
import { IWithdrawList } from '@/libs/interfaces/common';

// import services
import { balanceInfoService, withdrawListService } from '@/libs/services';

// import utils
import { formatPrice } from '@/utils/convertNumber';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/rootReducer';

const WithdrawPage: React.FC = () => {
  const router = useRouter();
  const { filter, pagination } = useSelector((state: RootState) => state);

  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [openModal, setOpenModal] = React.useState<boolean>(false);
  const [value, setValue] = React.useState(0);
  const [balanceInfo, setBalanceInfo] = React.useState<number>(0);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    router.push('/photographer/withdraw/history');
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
        isPending: false,
        page: pagination.currentPage.toString() || '1',
        query: filter.query || '',
        start_date: filter.start_date || '',
        end_date: filter.end_date || ''
      };

      const res = await withdrawListService(request, true);

      if (res.data?.withdrawList) {
        setWithdrawList(res.data.withdrawList);
      }
      const data = await balanceInfoService();
      if (data.data?.total_balance) {
        setBalanceInfo(data.data?.total_balance as number);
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
            {/* <Button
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
            </Button> */}
          </Stack>
        </Grid>
        {/* <Grid item xs={12} sx={{ borderBottom: '1px solid #FFFFFF33' }}>
          <Tabs value={value} onChange={handleChange}>
            <Tab icon={<Money size={24} />} iconPosition="start" label="ONGOING REQUEST" />
            <Tab icon={<ClockCounterClockwise size={24} />} iconPosition="start" label="HISTORY" />
          </Tabs>
        </Grid> */}
      </Grid>
      <Container className="contentWrapper" maxWidth={false} sx={{ p: '0 !important' }}>
        <Stack
          sx={{
            borderRadius: '15px',
            border: '1px solid #ffffff10',
            padding: '20px',
            backgroundColor: '#1A1A1A',
            mt: 2
          }}
          flexDirection={'row'}
          justifyContent={'space-between'}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography sx={{ fontSize: '14px' }}>Withdrawable Balance</Typography>
            <h2
              style={{
                fontSize: '24px',
                fontWeight: '800',
                color: '#FFFFFF'
              }}
            >
              IDR{formatPrice(balanceInfo.toString(), ',')}
            </h2>
            <Typography sx={{ fontSize: '14px', marginTop: '14px' }}>
              Last Update {dayjs().format('DD MMM YYYY')}
            </Typography>
          </Box>
          <div>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                display: 'flex',
                justifyItems: 'center',
                justifyContent: 'center',
                padding: '10px',
                borderRadius: '20px'
              }}
            >
              <Info style={{ marginRight: '6px' }} />
              <small>Your balance will be transferred to your Payroll account</small>
            </div>
          </div>
        </Stack>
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

export default WithdrawPage;
