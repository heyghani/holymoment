'use client';
// import modules
import React from 'react';
import { FieldProps, getIn } from 'formik';

// import MUI components
import { TextField, TextFieldProps } from '@mui/material';

// import utils
import { formatPrice } from '@/utils/convertNumber';

// define base input component
const CurrencyV2Component: React.FC<FieldProps & TextFieldProps> = props => {
  const { error, helperText, field, form } = props;

  const isTouched = getIn(form?.touched, field?.name);
  const errorMessage = getIn(form?.errors, field?.name);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!/[0-9]/.test(e.key) && props.inputMode === 'numeric' && e.key !== 'Enter') {
      e.preventDefault();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // revert without comma
    const revertValue = e.target.value.replace(/,/g, '');
    const formattedValue = formatPrice(revertValue, ',');
    form.setFieldValue(field.name, formattedValue);
  };

  return (
    <TextField
      {...field}
      {...props}
      value={field.value || ''}
      error={error ?? Boolean(isTouched && errorMessage)}
      helperText={helperText ?? (isTouched && errorMessage)}
      onChange={handleChange}
      inputProps={{
        ...props.inputProps,
        inputMode: props.inputMode === 'numeric' ? 'numeric' : 'text',
        onKeyPress: handleKeyPress,
        sx: {
          padding: '8px',
          fontSize: '16px',
          fontFamily: 'inherit',
          fontWeight: '400',
          color: 'white',
          '&::placeholder': {
            color: '#8D8D8D',
            fontWeight: '500',
            opacity: '0.3'
          },

          '&[type=number]': {
            MozAppearance: 'textfield'
          },

          '&::-webkit-outer-spin-button': {
            WebkitAppearance: 'none',
            margin: 0
          },
          '&::-webkit-inner-spin-button': {
            WebkitAppearance: 'none',
            margin: 0
          },
          '::-webkit-calendar-picker-indicator': {
            filter: 'invert(63%) sepia(81%) saturate(3944%) hue-rotate(166deg) brightness(108%) contrast(110%)'
          }
        }
      }}
      InputProps={{
        ...props.InputProps,
        sx: {
          borderRadius: '12px'
        }
      }}
      FormHelperTextProps={{
        sx: { mt: 1, ml: 0, fontSize: '12px' }
      }}
    />
  );
};

// export base input component
export default CurrencyV2Component;
