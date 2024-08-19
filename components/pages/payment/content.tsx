'use client';

// import modules
import React from 'react';
import Image from 'next/image';
import { Box, Button, Checkbox, Divider, IconButton, Link, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';

// import modules
import { Circle, CheckCircle, CaretLeft } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

// import interfaces
import { IPromos, IResponseCart, IResponseDirectCheckout } from '@/libs/interfaces/common';
import { IDirectCheckoutPhoto, IPaymentBody } from '@/libs/interfaces/cart';

// import utils
import { numberUtils, localStorageUtils } from '@/utils';

// import services
import { cartService } from '@/libs/services';

// import context
import { StoreContext } from '@/contexts/context';
import { useCleverTap } from '@/hooks/useClevertap';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface PaymentContentProps {
  cart?: IResponseCart | IResponseDirectCheckout;
  type: 'direct_checkout' | 'cart' | '';
  id: number;
}

const PaymentContent: React.FC<PaymentContentProps> = props => {
  const dispatch = useAppDispatch();
  const { captureEvent } = useCleverTap();
  const router = useRouter();
  const [cart, setCart] = React.useState(props.cart);
  const paid = cart?.paid_photos.reduce((sum, item) => sum + item.photo.price, 0) || 0;
  const [selectedMethod, setSelectedMethod] = React.useState('');

  const hideHollyDollar = true;

  React.useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const promo: IPromos | undefined = localStorageUtils.get('promo_code');
      let response;
      if (props.type == 'direct_checkout') {
        const body: IDirectCheckoutPhoto = {
          photo: props.id
        };
        if (promo) {
          body.promo_code = promo.code;
        }
        response = await cartService.directCheckoutPhoto(body);
        const { data } = response;
        if (data?.direct_checkout?.payment_pending_url) {
          router.push(
            `/user/payment/status/${data?.direct_checkout.session_id}?payment_status=waiting&type=cart&id=${props.id}`
          );
        }
        setCart(response.data?.direct_checkout);
      }

      if (props.type == 'cart') {
        response = await cartService.getCurrentCart({ promo_code: promo?.code || '' });
        const { data } = response;
        if (data?.cart?.payment_pending_url) {
          router.push(`/user/payment/status/${data?.cart.session_id}?payment_status=waiting&type=cart&id=${props.id}`);
        }
        setCart(response.data?.cart);
      }
    } catch (error: any) {
      dispatch(
        updateNotification({
          show: true,
          message: error.message || '',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    }
  };

  const handlePayment = async () => {
    try {
      localStorageUtils.remove('selected_photo');
      const body: IPaymentBody = {
        success_redirect_url: `${process.env.NEXT_PUBLIC_BASE_URL}/user/payment/status/${cart?.session_id}?payment_status=success`,
        failed_redirect_url: `${process.env.NEXT_PUBLIC_BASE_URL}/user/payment/status/${cart?.session_id}?payment_status=failed`
      };
      const promo: IPromos | undefined = localStorageUtils.get('promo_code');
      if (promo) {
        body.promo_code = promo.code;
      }
      if (props.type == 'direct_checkout') {
        body.session_id = cart?.session_id;
      }

      const response = await cartService.payment(body);
      const { data, isSuccess } = response;

      if (!response.isSuccess) {
        throw new Error(response.message || 'Oops! Something went wrong');
      }

      if (isSuccess) {
        captureEvent('Payment Success', {
          Method: 'User doing a payment',
          Status: 'Payment success'
        });
        localStorageUtils.remove('selected_cart');
        if (data?.payment?.amount == 0) {
          router.push(`/user/payment/status/${cart?.session_id}?payment_status=success`);
          return;
        }

        if (data?.payment?.is_payment_pending) {
          localStorageUtils.remove('promo_code');
          window.location.href = data.payment.checkout_url;
        }
      }
    } catch (error: any) {
      captureEvent('Payment Failed', {
        Method: 'User doing a payment',
        Status: 'Payment failed'
      });
      dispatch(
        updateNotification({
          show: true,
          message: error.message || '',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    }
  };

  const handleSelectMethod = (value: string) => {
    setSelectedMethod(prev => {
      if (prev == value) {
        return '';
      }

      return value;
    });
  };

  const TotalPayment = () => {
    return (
      <React.Fragment>
        <Box className={'totalComponent'}>
          <Typography noWrap component="p">
            Total Payment
          </Typography>
          <Typography noWrap component="h3" fontWeight={700} gutterBottom>
            IDR{numberUtils(cart?.total || 0, ',')}
          </Typography>
        </Box>
      </React.Fragment>
    );
  };

  return (
    <Box className="withPadding paymentPage">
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
        <h2>Payment</h2>
        <Box width={32}></Box>
      </Stack>
      <Stack className="contentNav" flexDirection={'row'} gap={2} alignItems={'center'}>
        <Box className="active" />
        <Box className="active" />
        {props.type == 'cart' ? <Box className="active" /> : null}
      </Stack>
      <Box mt={8} className="contentWrapper">
        <Grid container spacing={3}>
          <Grid item md={12} lg={7} maxWidth={'100vw'}>
            <Stack gap={3}>
              <Stack flexDirection={'column'} gap={3}>
                <Stack
                  className="btnContent withBg"
                  flexDirection={'row'}
                  justifyContent={'flex-start !important'}
                  alignItems={'center'}
                  gap={2}
                  py={'30px !important'}
                >
                  <Checkbox
                    icon={<Circle size={32} color="#ffffff" weight="light" />}
                    checkedIcon={<CheckCircle size={32} color="#FFC90D" weight="light" />}
                    checked={selectedMethod == 'xendit'}
                    onChange={() => handleSelectMethod('xendit')}
                  />
                  <Stack gap={1}>
                    <Stack flexDirection={'row'} gap={0.5} alignItems={'center'}>
                      <Typography noWrap component="h4" fontWeight={500}>
                        Pay with
                      </Typography>
                      <Image
                        src={'/assets/icon/payment/xendit.png'}
                        alt="payment"
                        height={32}
                        width={75.4}
                        unoptimized
                      />
                    </Stack>
                    <Stack flexDirection={'row'} gap={0.5} alignItems={'center'}>
                      <Stack className="iconPayment">
                        <Image
                          src={'/assets/icon/payment/qris.png'}
                          alt="payment"
                          height={12}
                          width={32.51}
                          unoptimized
                        />
                      </Stack>
                      <Stack className="iconPayment">
                        <Image
                          src={'/assets/icon/payment/master.png'}
                          alt="payment"
                          height={16}
                          width={28.89}
                          unoptimized
                        />
                      </Stack>
                      <Stack className="iconPayment">
                        <Image
                          src={'/assets/icon/payment/visa.png'}
                          alt="payment"
                          height={12}
                          width={37.04}
                          unoptimized
                        />
                      </Stack>
                      <Stack className="iconPayment">
                        <Image
                          src={'/assets/icon/payment/union.png'}
                          alt="payment"
                          height={15}
                          width={24}
                          unoptimized
                        />
                      </Stack>
                      <Stack className="iconPayment">
                        <Typography noWrap component="h4" fontWeight={400}>
                          +2
                        </Typography>
                      </Stack>
                    </Stack>
                    <p>Accept QRIS, e-Wallet, Bank Transfer, Virtual Account, and other various method.</p>
                  </Stack>
                </Stack>
              </Stack>
              <Stack flexDirection={'column'} gap={3}>
                {!hideHollyDollar && (
                  <Stack
                    className="btnContent withBg disabled"
                    flexDirection={'row'}
                    justifyContent={'flex-start !important'}
                    alignItems={'center'}
                    gap={2}
                    py={'30px !important'}
                  >
                    <Checkbox
                      icon={<Circle size={32} color="#ffffff" weight="light" />}
                      checkedIcon={<CheckCircle size={32} color="#FFC90D" weight="light" />}
                      checked={selectedMethod == 'holy_dollar'}
                      onChange={() => handleSelectMethod('holy_dollar')}
                    />
                    <Stack gap={1}>
                      <Stack flexDirection={'row'} gap={1} alignItems={'center'}>
                        <Image
                          src={'/assets/icon/payment/holy.png'}
                          alt="payment"
                          height={14}
                          width={21.58}
                          unoptimized
                        />
                        <Typography noWrap component="h4" fontWeight={500}>
                          Holy Dollar
                        </Typography>
                      </Stack>

                      <p>Accept QRIS, e-Wallet, Bank Transfer, Virtual Account, and other various method.</p>
                    </Stack>
                  </Stack>
                )}
              </Stack>
              <p className="label">
                By clicking Pay with Credit/Debit Card, i agree to the THIRDPAYMENTGTWY{' '}
                <Link color="primary" onClick={() => router.push('/user/tnc')}>
                  Terms & Conditions
                </Link>
              </p>
            </Stack>
          </Grid>
          <Grid item md={12} lg={5}>
            <Box className="cardComponent mobileHidden" sx={{ gap: '0px !important' }}>
              <h2>Checkout</h2>
              <Stack mt={4} divider={<Divider />} flexDirection={'column'} gap={3}>
                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-end'}>
                  <Box>
                    <Typography noWrap component="h3" fontWeight={700} gutterBottom>
                      Sub Total
                    </Typography>
                    {props.type == 'direct_checkout' ? null : (
                      <Typography noWrap component="p">
                        {cart?.free_photos.length || 0} Free Photos
                      </Typography>
                    )}
                    <Typography noWrap component="p">
                      {cart?.paid_photos.length || 0} Paid Photos
                    </Typography>
                  </Box>
                  <Typography noWrap component="h3">
                    IDR{numberUtils(paid || 0, ',')}
                  </Typography>
                </Stack>
                {cart?.taxes.map(tax => {
                  let totalPaid: number = 0;
                  if (tax.discount_type == 'Percentage') {
                    const taxPercentage = parseFloat(tax.value) / 100;
                    totalPaid = paid * taxPercentage;
                  }

                  if (tax.discount_type == 'FixPrice') totalPaid = tax.raw_value;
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
                {cart?.promos.map(promo => {
                  let totalPaid: number = 0;
                  if (promo.discount_type == 'Percentage') {
                    const discountPercentage = parseFloat(promo.value) / 100;
                    totalPaid = paid * discountPercentage;
                  }

                  if (promo.discount_type == 'FixPrice') totalPaid = promo.raw_value;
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
              </Stack>
              <Box className="mobileHidden" mt={4}>
                <TotalPayment />
              </Box>
              <Button
                color="primary"
                sx={{ mt: 2, mb: 0.5 }}
                variant="contained"
                className="btn btnPrimary"
                disabled={selectedMethod ? false : true}
                onClick={handlePayment}
              >
                Pay Now
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
      <Stack className="btnCheckoutMobile" flexDirection={'row'} justifyContent={'space-between'}>
        <TotalPayment />

        <Button
          color="primary"
          variant="contained"
          className="btn btnPrimary"
          disabled={selectedMethod ? false : true}
          onClick={handlePayment}
        >
          Pay Now
        </Button>
      </Stack>
    </Box>
  );
};

export default PaymentContent;
