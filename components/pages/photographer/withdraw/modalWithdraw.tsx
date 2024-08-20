'use client';
//import modules
import React from 'react';
import { FormikProvider, Form, Field } from 'formik';
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  Grid,
  InputAdornment,
  Stack,
  Switch,
  Typography,
  styled
} from '@mui/material';
import dayjs from 'dayjs';
import * as yup from 'yup';

// import components
import TextFieldComponent from '@/components/form/TextField';
import CurrencyComponent from '@/components/form/Currency/currencyV2';
import SelectComponent from '@/components/form/Select';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import services
import {
  allBankDataService,
  balanceInfoService,
  minimumWithdrawService,
  withdrawRequestService
} from '@/libs/services';

// import utils
import { formatPrice } from '@/utils/convertNumber';

// import validation
import { withdrawSchema } from '@/libs/validations/photographer';
import { IResponseSelect } from '@/libs/interfaces/common';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface ModalBulkProps {
  open: boolean;
  handleClose: () => void;
}

const CustomSwitch = styled(Switch)(({ theme }) => ({
  width: 28,
  height: 16,
  padding: 0,
  display: 'flex',
  '&:active': {
    '& .MuiSwitch-thumb': {
      width: 15
    },
    '& .MuiSwitch-switchBase.Mui-checked': {
      transform: 'translateX(9px)'
    }
  },
  '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(12px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#FFC90D'
      }
    }
  },
  '& .MuiSwitch-thumb': {
    boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
    width: 12,
    height: 12,
    borderRadius: 6,
    transition: theme.transitions.create(['width'], {
      duration: 200
    })
  },
  '& .MuiSwitch-track': {
    borderRadius: 16 / 2,
    opacity: 1,
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.25)',
    boxSizing: 'border-box'
  }
}));

const ModalBulkUpload = (props: ModalBulkProps) => {
  const dispatch = useAppDispatch();
  const { open, handleClose } = props;

  const [balanceInfo, setBalanceInfo] = React.useState<number>(0);
  const [bankList, setBankList] = React.useState<IResponseSelect[] | []>([]);
  const [withdrawAll, setWithdrawAll] = React.useState<boolean>(false);
  const [minimumWithdraw, setMinimumWithdraw] = React.useState<number>(10000);

  const formik = useCustomFormik({
    initialValues: {
      payout_request: '',
      payout_target: '0',
      payout_target_value: ''
    },
    validationSchema: withdrawSchema().shape({
      payout_request: yup
        .string()
        .test(
          'max-amount',
          `Amount cannot exceed Rp${formatPrice(balanceInfo, ',')}`,
          value => value !== undefined && parseInt(value.replace(/,/g, '')) <= balanceInfo
        )
        .test(
          'minimum-amount',
          `Minimum amount Rp${formatPrice(minimumWithdraw, ',')}`,
          value => value !== undefined && parseInt(value.replace(/,/g, '')) >= minimumWithdraw
        )
        .required('Payout Nominal is required')
    }),
    onSubmit: async payload => {
      const data = {
        payout_request: parseInt(payload.payout_request.replace(/,/g, '')),
        payout_target: bankList.filter(item => item.name === payload.payout_target)[0].name.toLowerCase(),
        payout_target_value: payload.payout_target_value
      };

      const res = await withdrawRequestService(data);

      if (res.isSuccess) {
        handleClose();
        formik.resetForm();
        setWithdrawAll(false);
      }

      dispatch(
        updateNotification({
          show: true,
          message: res.message || '',
          type: res.isSuccess ? 'success' : 'error',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    }
  });

  React.useEffect(() => {
    async function fetchData() {
      const data = await balanceInfoService();
      const bankList = await allBankDataService();
      const withdraw = await minimumWithdrawService();

      if (data.data?.total_balance) {
        setBalanceInfo(data.data.total_balance as number);
      }
      if (bankList.data?.bankList) {
        setBankList(bankList.data?.bankList);
      }
      if (withdraw.data?.withdraw) {
        setMinimumWithdraw(
          typeof withdraw.data?.withdraw === 'string' ? parseInt(withdraw.data.withdraw) : withdraw.data.withdraw
        );
      }
    }
    fetchData();
  }, []);

  const handleWithdrawChange = () => {
    if (withdrawAll) {
      setWithdrawAll(false);
    } else {
      setWithdrawAll(true);
    }
  };

  React.useEffect(() => {
    if (withdrawAll) {
      formik.setFieldValue('payout_request', formatPrice(balanceInfo, ','));
    }

    if (!withdrawAll) {
      formik.setFieldValue('payout_request', '');
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [withdrawAll]);

  return (
    <React.Fragment>
      <Dialog
        open={open}
        onClose={() => {
          handleClose();
          formik.resetForm();
          setWithdrawAll(false);
        }}
        maxWidth={'md'}
        fullWidth
        PaperProps={{
          sx: {
            position: 'relative',
            background: '#0A0A0A',
            borderRadius: '12px',
            border: '1px solid #FFFFFF12',
            padding: '58px 18px 18px 18px',
            overflow: 'visible'
          }
        }}
      >
        <Box
          component="img"
          src={'/assets/waiting.png'}
          alt=""
          sx={{ width: 275, position: 'absolute', top: '-120px', left: '0px', zIndex: '9999' }}
        />
        <DialogContent sx={{ p: 2, mb: 2 }}>
          <Box sx={{ mb: 2 }}>
            <h2>REQUEST WITHDRAW</h2>
          </Box>
          <FormikProvider value={formik}>
            <Form>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <Stack flexDirection={'column'} gap={3}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <Stack
                        sx={{
                          borderRadius: '15px',
                          border: '1px solid #ffffff10',
                          padding: '20px',
                          backgroundColor: '#10101080'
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
                            IDR{formatPrice(balanceInfo, ',')}
                          </h2>
                        </Box>
                        <Typography sx={{ fontSize: '14px' }}>{dayjs().format('DD MMM YYYY')}</Typography>
                      </Stack>
                    </Grid>
                  </Grid>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <Stack>
                        <Field
                          component={CurrencyComponent}
                          size="small"
                          name="payout_request"
                          inputMode="numeric"
                          placeholder={`Minimum Rp${formatPrice(minimumWithdraw, ',')}`}
                          InputProps={{
                            startAdornment: <InputAdornment position="start">Rp</InputAdornment>
                          }}
                          value={formik.values.payout_request}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={12} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'end' }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ fontSize: '14px' }}>Withdraw all balance</Typography>
                        <CustomSwitch onChange={handleWithdrawChange} value={withdrawAll} />
                      </Stack>
                    </Grid>
                  </Grid>
                  <Grid container spacing={2}>
                    <Grid item xs={3}>
                      <Stack>
                        <Field
                          component={SelectComponent}
                          size="small"
                          name="payout_target"
                          options={bankList || []}
                          value={formik.values.payout_target}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={9}>
                      <Stack>
                        <Field
                          component={TextFieldComponent}
                          size="small"
                          name="payout_target_value"
                          placeholder="Bank Account"
                          value={formik.values.payout_target_value}
                          inputMode="numeric"
                        />
                      </Stack>
                    </Grid>
                  </Grid>
                </Stack>
                <Stack flexDirection={'column'} gap={2}>
                  <Button
                    color="primary"
                    sx={{ mt: 2, mb: 0.5 }}
                    variant="contained"
                    className="btn btnPrimary"
                    type="submit"
                    disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
                  >
                    Request
                  </Button>
                </Stack>
              </Box>
            </Form>
          </FormikProvider>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
};

export default ModalBulkUpload;
