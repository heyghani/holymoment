'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@mui/material';
import { Form, FormikProvider } from 'formik';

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

const FormSignIn = () => {
  const { captureEvent } = useCleverTap();
  const { actions } = React.useContext(StoreContext);
  const router = useRouter();

  const formik = useCustomFormik({
    initialValues: {
      phone_number: ''
    },
    validationSchema: verificationSchema,
    onSubmit: async payload => {
      const nextRoute = '/auth/user/verification';
      const res = await verificationService(payload);
      if (res.isSuccess) {
        captureEvent('Login successfully', {
          'Phone Number': payload.phone_number,
          Status: 'Logged in success',
          'Data Type': 'String'
        });
        actions.LOGIN_OTP({
          phone_number: payload.phone_number
        });
        router.push(nextRoute);
      } else {
        captureEvent('Login failed', {
          'Phone Number': payload.phone_number,
          Status: 'Logged in failed',
          'Data Type': 'String'
        });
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
      <Form>
        <FormikField
          name="phone_number"
          adornmentFrontLabel={<Image width={16} height={16} alt="id" src={'/assets/flag.png'} />}
          fieldType={FormikFieldType.TextField}
          placeholder="62xxx"
          helperText="Mobile Number"
          type="text"
          inputMode="numeric"
          htmlAttributes={{ min: 0 }}
        />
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
