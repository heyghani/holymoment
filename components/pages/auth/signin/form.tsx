'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Box, Button } from '@mui/material';
import { Field, Form, FormikProvider } from 'formik';

// import component
import FormikField, { FormikFieldType } from '@/components/fields/FormikField';

// import context
import { StoreContext } from '@/contexts/context';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import service
import { verificationService } from '@/libs/services';

// import validation
import { verificationSchema } from '@/libs/validations';
import { useCleverTap } from '@/hooks/useClevertap';
import CountryFlag from '@/components/form/CountryFlag';
import { phoneNumberUtils } from '@/utils';
import { updateNotification } from '@/store/slices/notificationSlice';
import { useAppDispatch } from '@/store';
import { updateLoginOTP } from '@/store/slices/loginOtpSlice';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { countries } from '@/components/form/CountryFlag/countries';

const FormSignIn = () => {
  const dispatch = useAppDispatch();
  const { captureEvent } = useCleverTap();
  const { executeRecaptcha } = useGoogleReCaptcha();
  const router = useRouter();

  let userAgent = '';

  React.useEffect(() => {
    userAgent = navigator.userAgent;
  }, []);

  const formik = useCustomFormik({
    initialValues: {
      country_code: 'ID',
      phone_number: ''
    },
    validationSchema: verificationSchema,
    onSubmit: async payload => {
      const nextRoute = '/auth/user/verification';
      const validatePhone = phoneNumberUtils(payload.phone_number);
      const phoneCode = countries.find(option => option.code === payload.country_code);
      const phoneNumber = `+${phoneCode?.phone}${validatePhone}`;

      if (!executeRecaptcha) {
        console.log('Not available to execute recaptcha');
        return;
      }

      const gRecaptchaToken = await executeRecaptcha('login');

      const res = await verificationService(
        { phone_number: phoneNumber, 'g-recaptcha-response': gRecaptchaToken },
        navigator.userAgent
      );
      if (res.isSuccess) {
        captureEvent('Phone Number', {
          'Phone Number': phoneNumber,
          Status: 'Logged in success',
          'Data Type': 'String'
        });
        captureEvent('Login Status', {
          Status: true,
          'Data Type': 'Boolean'
        });
        dispatch(
          updateLoginOTP({
            phone_number: phoneNumber
          })
        );
        router.push(nextRoute);
      } else {
        captureEvent('Login Status', {
          Status: false,
          'Data Type': 'Boolean'
        });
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

  return (
    <FormikProvider value={formik}>
      <Form>
        <Box display="flex" alignItems={'center'}>
          <Field
            component={CountryFlag}
            size="small"
            type="text"
            name="country_code"
            value={formik.values.country_code}
          />
          <FormikField
            name="phone_number"
            fieldType={FormikFieldType.TextField}
            placeholder="Enter Mobile Number"
            helperText="Mobile Number"
            type="text"
            inputMode="numeric"
            htmlAttributes={{ min: 0 }}
            sx={{ ml: 2, flex: 1 }}
          />
        </Box>
        <Button
          type="submit"
          color="primary"
          sx={{ mt: 4, mb: 0.5 }}
          variant="contained"
          className="btn btnPrimary"
          disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
        >
          Continue
        </Button>
      </Form>
    </FormikProvider>
  );
};

export default FormSignIn;
