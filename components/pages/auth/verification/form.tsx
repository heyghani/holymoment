'use client';

// import modules
import React from 'react';
import OtpInput from 'react-otp-input';
import { useRouter } from 'next/navigation';
import { Form, FormikProvider } from 'formik';
import { Box, Button, Link, Stack } from '@mui/material';
import { ArrowBackIosNewOutlined } from '@mui/icons-material';

// import context
import { StoreContext } from '@/contexts/context';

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

const FormOTP = () => {
  const { state, actions } = React.useContext(StoreContext);
  const router = useRouter();

  const [limit, setLimit] = React.useState<number>(1);

  const addLimit = () => {
    setLimit(limit + 1);
  };

  const formik = useCustomFormik({
    initialValues: {
      phone_number: state.loginOTP.phone_number || '',
      confirmation_code: ''
    },
    validationSchema: signInSchema,
    onSubmit: async payload => {
      const res = await signInService(payload);
      if (res.isSuccess) {
        localStorageUtils.remove('cartPhotos');
        router.push(res.data?.type?.isSelfie ? '/dashboard' : '/facescan');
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
    <FormikProvider value={formik}>
      <Box>
        <Stack flexDirection="column" nextjs-14className="header" spacing={1}>
          <Link mb={0.5} onClick={() => router.back()} className="linkBack">
            <ArrowBackIosNewOutlined sx={{ fontSize: '12px' }} />
            <span className="mobileHidden">Back</span>
          </Link>
          <h2>OTP Verification</h2>
        </Stack>
        <p>Please enter the 6 digit OTP we sent to your Whatsapp {state.loginOTP.phone_number}</p>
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

        <Button
          type="submit"
          color="primary"
          sx={{ mt: 3, mb: 3 }}
          variant="contained"
          className="btn btnPrimary"
          disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
        >
          Continue
        </Button>
        <ResendCode
          resendTime={30 * (limit > 1 ? limit / 2 : limit)}
          phoneNumber={state.loginOTP.phone_number}
          limit={limit}
          setLimit={addLimit}
        />
      </Form>
    </FormikProvider>
  );
};

export default FormOTP;
