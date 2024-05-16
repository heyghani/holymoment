'use client';

import React from 'react';
import { Button } from '@mui/material';
import { Form, FormikProvider } from 'formik';
import FormikField, { FormikFieldType } from '@/_component/FormikField';
import useCustomFormik from '@/_hooks/useCustomFormik';
import Image from 'next/image';
import { loginSchema } from '@/_lib/validations';
import { signInService } from '@/_lib/services';
import { StoreContext } from '@/_context/context';
import { useRouter } from 'next/navigation';

interface FormSignInProps {}

const FormSignIn: React.FC<FormSignInProps> = () => {
  const { state, actions } = React.useContext(StoreContext);
  const router = useRouter();

  const formik = useCustomFormik({
    initialValues: {
      phone_number: '',
      confirmation_code: '123456'
    },
    validationSchema: loginSchema(),
    onSubmit: async payload => {
      const nextRoute = '/auth/otp';
      const res = await signInService.fetchSignIn(payload);
      if (res.isSuccess) {
        router.push(nextRoute);
      }

      actions.UPDATE_NOTIFICATION({
        show: true,
        message: res.message
      });
    }
  });

  return (
    <>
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
            sx={{ mt: 1.5, mb: 0.5 }}
            variant="contained"
            className="btn btnPrimary"
          >
            Continue
          </Button>
        </Form>
      </FormikProvider>
    </>
  );
};

export default FormSignIn;
