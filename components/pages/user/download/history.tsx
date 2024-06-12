'use client';

// import modules
import React from 'react';
import { Box, Button, Divider, IconButton, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { CaretLeft } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

// import interface
import { IResponseViewTransaction } from '@/libs/interfaces/common';

// import utils
import { numberUtils, dateUtils } from '@/utils';

interface DownloadHistoryContentProps {
  transaction?: IResponseViewTransaction;
}

const DownloadHistoryContent: React.FC<DownloadHistoryContentProps> = props => {
  const { transaction } = props;
  const router = useRouter();
  const paid = transaction?.paid.reduce((sum, item) => sum + item.photo.price, 0) || 0;
  let totalPayment = paid;

  return (
    <>
      <Stack
        mt={6}
        mb={4}
        className="contentHeader"
        flexDirection={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <IconButton aria-label="back" onClick={() => router.back()}>
          <CaretLeft size={24} />
        </IconButton>
        <h2>Transaction History</h2>
        <Box width={32}></Box>
      </Stack>
      <Box mt={8} className="contentWrapper">
        <Grid container spacing={5}>
          <Grid item md={12} lg={7} maxWidth={'100vw'}>
            <Stack divider={<Divider />} flexDirection={'column'} gap={3}>
              {transaction?.photos.map(item => {
                if (item.status > 0) {
                  return (
                    <Stack
                      key={item.download_url}
                      className="cartList"
                      flexDirection={'row'}
                      alignItems={'center'}
                      gap={4}
                    >
                      <img src={item.photo.url} alt="" />
                      <Box maxWidth={'50%'} className="cartListDetail">
                        <Typography noWrap component="h4" fontWeight={700}>
                          {item.photo.filename}
                        </Typography>
                        <Typography noWrap component="p" gutterBottom>
                          {item.photo.location}
                        </Typography>
                        <Typography noWrap component="p" gutterBottom>
                          By @{item.photo.photographer.username}
                        </Typography>
                        <Typography noWrap mt={2}>
                          {item.status == 1 ? 'Free Photos' : `Premium - IDR${numberUtils(item.photo.price, ',')}`}
                        </Typography>
                      </Box>
                    </Stack>
                  );
                }
                return null;
              })}
            </Stack>
          </Grid>
          <Grid item md={12} lg={5} width={'100vw'} className="summaryCard">
            <Box className="cardComponent" sx={{ gap: '0px !important' }}>
              <h2>ORDER SUMMARY</h2>
              <Stack mt={4} divider={<Divider />} flexDirection={'column'} gap={3}>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Transaction ID
                    </Typography>
                    <Typography noWrap component="p">
                      {transaction?.session_id}
                    </Typography>
                  </Box>
                </Stack>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Transaction Date
                    </Typography>
                    <Typography noWrap component="p">
                      {transaction?.purchased_at ? dateUtils(transaction?.purchased_at, 'MMMM DD, YYYY • hh:mma') : ''}
                    </Typography>
                  </Box>
                </Stack>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Payment Method
                    </Typography>
                    <Typography noWrap component="p">
                      {transaction?.payment_gateway}
                    </Typography>
                  </Box>
                </Stack>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Sub Total
                    </Typography>
                    <Typography noWrap component="p">
                      {transaction?.free.length || 0} Free Photos
                    </Typography>
                    <Typography noWrap component="p">
                      {transaction?.paid.length || 0} Paid Photos
                    </Typography>
                  </Box>
                  <Typography noWrap component="h3">
                    IDR{numberUtils(paid || 0, ',')}
                  </Typography>
                </Stack>
                {transaction?.taxes.map(tax => {
                  let totalPaid: number = 0;
                  if (tax.discount_type == 'Percentage') {
                    const taxPercentage = parseFloat(tax.value) / 100;
                    totalPaid = paid * taxPercentage;
                  }

                  if (tax.discount_type == 'FixPrice') totalPaid = tax.raw_value;
                  totalPayment = totalPayment + totalPaid;
                  return (
                    <Stack key={tax.id} flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                      <Box>
                        <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                          Tax
                        </Typography>
                        <Typography noWrap component="p">
                          {tax.value + ' ' + tax.name}
                        </Typography>
                      </Box>
                      <Typography noWrap component="h3">
                        IDR{numberUtils(totalPaid, ',')}
                      </Typography>
                    </Stack>
                  );
                })}
                {transaction?.promos.map(promo => {
                  let totalPaid: number = 0;
                  if (promo.discount_type == 'Percentage') {
                    const discountPercentage = parseFloat(promo.value) / 100;
                    totalPaid = paid * discountPercentage;
                  }

                  if (promo.discount_type == 'FixPrice') totalPaid = promo.raw_value;
                  totalPayment = totalPayment - totalPaid;
                  return (
                    <Stack
                      key={promo.code}
                      flexDirection={'row'}
                      justifyContent={'space-between'}
                      alignItems={'flex-end'}
                    >
                      <Box>
                        <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                          Discount
                        </Typography>
                        <Typography noWrap component="p">
                          CODE: {promo.code}
                        </Typography>
                      </Box>
                      <Typography noWrap component="h3">
                        - IDR{numberUtils(totalPaid, ',') || ''}
                      </Typography>
                    </Stack>
                  );
                })}
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Total Payment
                    </Typography>
                  </Box>
                  <Typography noWrap component="h3">
                    IDR{numberUtils(totalPayment || 0, ',')}
                  </Typography>
                </Stack>
                {/* <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Button color="primary" variant="contained" className="btn btnPrimary ">
                    Download All
                  </Button>
                </Stack> */}
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Box>
      <Stack className="btnCheckoutMobile" flexDirection={'row'} justifyContent={'space-between'}>
        <Box>
          <Typography noWrap component="p">
            Total Payment
          </Typography>
          <Typography noWrap component="h3">
            IDR{numberUtils(totalPayment || 0, ',')}
          </Typography>
        </Box>
        {/* <Button
          color="primary"
          variant="contained"
          className="btn btnPrimary "
        >
          Download All
        </Button> */}
      </Stack>
    </>
  );
};

export default DownloadHistoryContent;
