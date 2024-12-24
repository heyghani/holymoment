'use client';
// import modules
import React, { useEffect } from 'react';
import OtpInput from 'react-otp-input';
import { useRouter } from 'next/navigation';
import { Form, FormikProvider } from 'formik';
import { Box, Button, Link, Stack } from '@mui/material';
import { ArrowBackIosNewOutlined } from '@mui/icons-material';

// import components
import ResendCode from '@/components/pages/auth/verification/resend';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import services
import { signInService } from '@/libs/services';

// import validations
import { signInSchema } from '@/libs/validations';

// import utils
import { localStorageUtils } from '@/utils';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/rootReducer';
import { platform } from 'os';
import ModalWrongOTP from './modalCooldown';

const maxAttempt = 6;
const FormOTP = () => {
  const dispatch = useAppDispatch();
  const { loginOtp } = useSelector((state: RootState) => state);
  const router = useRouter();

  let userAgent = '';

  React.useEffect(() => {
    userAgent = navigator.userAgent;
  }, []);

  const [showModalError, setShowModalError] = React.useState<boolean>(false);
  const [limit, setLimit] = React.useState<number>(0);
  const [isError, setIsError] = React.useState<boolean>(false);
  const [errorMsg, setErrorMsg] = React.useState<string>('');

  const addLimit = () => {
    setLimit(limit + 1);
  };

  const formik = useCustomFormik({
    initialValues: {
      phone_number: loginOtp.phone_number || '',
      confirmation_code: ''
    },
    validationSchema: signInSchema,
    onSubmit: async payload => {
      setIsError(false);
      const res = await signInService(payload, navigator.userAgent);
      let message: string = '';
      if (!res.isSuccess) {
        setIsError(true);
        if (res.code == 'too_much_attempts') {
          setShowModalError(true);
          setErrorMsg(res.message);
        }
        if (res.code == '2') {
          message = res.message;
          router.push('/auth/user/signin');
        }
        if (limit < maxAttempt - 1 && res.code == '1') {
          message = `OTP is incorrect, you have ${maxAttempt - (limit + 1)} attempt`;
          setErrorMsg(`Whoops! That doesn’t seem right. You can try ${maxAttempt - (limit + 1)} more times.`);
        }
        if (res.code == '40') {
          message = res.message;
          setErrorMsg(`Whoops! That doesn’t seem right. You can try ${maxAttempt - (limit + 1)} more times.`);
        } else {
          message = res.message;
        }
        addLimit();
      }

      if (res.isSuccess) {
        message = res.message;
        localStorageUtils.remove('cartPhotos');
        localStorageUtils.remove('promo_code');
        localStorageUtils.clear();
        router.push(res.data?.type?.isSelfie ? '/user' : '/user/facescan');
      }

      dispatch(
        updateNotification({
          show: true,
          message: message || '',
          type: res.isSuccess ? 'success' : 'error',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    }
  });

  // React.useEffect(() => {
  //   if (!loginOtp.phone_number || loginOtp.phone_number === '' || maxAttempt === limit) {
  //     setShowModalError(true);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [loginOtp.phone_number, limit]);

  return (
    <FormikProvider value={formik}>
      <ModalWrongOTP
        open={showModalError}
        onClose={() => setShowModalError(false)}
        mobileNumber={loginOtp.phone_number}
      />
      <Box>
        <Stack flexDirection="column" nextjs-14className="header" spacing={1}>
          <Link mb={0.5} onClick={() => router.back()} className="linkBack">
            <ArrowBackIosNewOutlined sx={{ fontSize: '12px' }} />
            <span className="mobileHidden">Back</span>
          </Link>
          <h2>OTP Verification</h2>
        </Stack>
        <p>Please enter the 6 digit OTP we sent to your Whatsapp {loginOtp.phone_number}</p>
      </Box>
      <Form>
        <Box className={`otpWrapper ${isError && 'otp-error'}`}>
          <OtpInput
            value={formik.values.confirmation_code}
            onChange={value => formik.setFieldValue('confirmation_code', value)}
            numInputs={6}
            inputType={'tel'}
            renderInput={props => <input {...props} />}
          />
          {isError && <p className="text-[#d30b0b] font-normal text-xs my-3 text-center">{errorMsg}</p>}
        </Box>

        <Button
          type="submit"
          color="primary"
          sx={{ mt: 3, mb: 3 }}
          variant="contained"
          className="btn btnPrimary"
          disabled={formik.isSubmitting || !formik.isValid || !formik.dirty || maxAttempt === limit}
        >
          Continue
        </Button>
        <ResendCode resendTime={60} phoneNumber={loginOtp.phone_number} userAgent={userAgent} />
      </Form>
    </FormikProvider>
  );
};

export default FormOTP;
