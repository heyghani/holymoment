'use client';
// import modules
import React from 'react';
import { Button } from '@mui/material';
import { Form, FormikProvider } from 'formik';

// import component
import FormikField, { FormikFieldType } from '@/components/fields/FormikField';

// import hooks
import useCustomFormik from '@/hooks/useCustomFormik';

// import service
import { cartService } from '@/libs/services';

// import validation
import { cartSchema } from '@/libs/validations';

// import utils
import { localStorageUtils } from '@/utils';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

interface FormDiscountPageProps {
  handleClose: () => void;
  fetchCurrentCart: (promo_code?: string) => void;
}

const FormDiscount: React.FC<FormDiscountPageProps> = props => {
  const dispatch = useAppDispatch();

  const formik = useCustomFormik({
    initialValues: {
      discount_code: ''
    },
    validationSchema: cartSchema.modalDisountSchema(),
    onSubmit: async payload => {
      try {
        const response = await cartService.checkPromo({ promo_code: payload.discount_code });
        if (response.isSuccess) {
          localStorageUtils.set('promo_code', JSON.stringify(response.data?.promo));
          await props.fetchCurrentCart(response.data?.promo?.code);
          props.handleClose();
          dispatch(
            updateNotification({
              message: response.message,
              position: {
                vertical: 'top',
                horizontal: 'center'
              },
              show: true,
              type: 'success'
            })
          );
        }
        if (!response.isSuccess) {
          throw new Error(response.message || 'Oops! Something went wrong');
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
    }
  });

  return (
    <FormikProvider value={formik}>
      <Form>
        <FormikField
          name="discount_code"
          fieldType={FormikFieldType.TextField}
          placeholder="Enter discount code"
          type="text"
          // inputMode="numeric"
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
          Apply Code
        </Button>
      </Form>
    </FormikProvider>
  );
};

export default FormDiscount;
