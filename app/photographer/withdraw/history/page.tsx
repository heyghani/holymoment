'use client';
// import modules
import React from 'react';
import { Button, Container, Grid, Stack, Tab, Tabs } from '@mui/material';
import { ClockCounterClockwise, Money } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

const WithdrawHistoryPage: React.FC = () => {
  const router = useRouter();

  const [value, setValue] = React.useState(1);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    router.push('/photographer/withdraw');
  };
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
      <Container className="contentWrapper" maxWidth={false} sx={{ p: '0 !important' }}></Container>
    </Container>
  );
};

export default WithdrawHistoryPage;
