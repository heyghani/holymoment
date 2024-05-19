'use client';

import React from 'react';
import OtpInput from 'react-otp-input';
import { useRouter } from 'next/navigation';
import { StoreContext } from '@/_context/context';
import useCustomFormik from '@/_hooks/useCustomFormik';
import { signInService } from '@/_lib/services';
import { loginSchema } from '@/_lib/validations';
import { Form, FormikProvider } from 'formik';
import { Box, Button, Link, Stack } from '@mui/material';
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';

interface FormOTPProps {}

const FormOTP: React.FC<FormOTPProps> = () => {
  const { state, actions } = React.useContext(StoreContext);
  const router = useRouter();

  const formik = useCustomFormik({
    initialValues: {
      phone_number: state.loginOTP.phone_number || '',
      confirmation_code: ''
    },
    validationSchema: loginSchema,
    onSubmit: async payload => {
      const res = await signInService(payload);
      if (res.isSuccess) {
        router.push(res.data?.user?.is_selfie_uploaded ? '/dashboard' : '/facescan');
      }

      actions.UPDATE_NOTIFICATION({
        show: true,
        message: res.message || '',
        type: res.isSuccess ? 'success' : 'error',
        position: {
          vertical: 'top',
          horizontal: 'center'
        }
      });
    }
  });

  return (
    <>
      <FormikProvider value={formik}>
        <Box>
          <Stack flexDirection="column" className="header" spacing={1}>
            <Link mb={0.5} href="/" className="linkBack">
              <ArrowBackIosNewOutlinedIcon sx={{ fontSize: '12px' }} />
              <span className="mobileHidden">Back</span>
            </Link>
            <h2>OTP Verification</h2>
          </Stack>
          <p>Please enter the 4 digit OTP we sent to your Whatsapp {state.loginOTP.phone_number}</p>
        </Box>
        <Form>
          <Box className="otpWrapper">
            <OtpInput
              value={formik.values.confirmation_code}
              onChange={value => formik.setFieldValue('confirmation_code', value)}
              numInputs={6}
              inputType={'tel'}
              renderInput={props => <input {...props} />}
            />
          </Box>

          <Button type="submit" color="primary" sx={{ mt: 1.5, mb: 3 }} variant="contained" className="btn btnPrimary">
            Continue
          </Button>
          <p className="label">
            Didn’t get your code? <Link color="primary">Resend in 00:15</Link>
          </p>
        </Form>
      </FormikProvider>
    </>
  );
};

export default FormOTP;
