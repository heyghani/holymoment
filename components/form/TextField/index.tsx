'use client';
// import modules
import React from 'react';
import { FieldProps, getIn } from 'formik';

// import MUI components
import { TextField, TextFieldProps } from '@mui/material';

// define base input component
const TextFieldComponent: React.FC<FieldProps & TextFieldProps> = props => {
  const { error, helperText, field, form } = props;

  const isTouched = getIn(form?.touched, field?.name);
  const errorMessage = getIn(form?.errors, field?.name);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!/[0-9]/.test(e.key) && props.inputMode === 'numeric' && e.key !== 'Enter') {
      e.preventDefault();
    }
  };

  return (
    <TextField
      {...field}
      {...props}
      error={error ?? Boolean(isTouched && errorMessage)}
      helperText={helperText ?? (isTouched && errorMessage)}
      inputProps={{
        ...props.inputProps,
        inputMode: props.inputMode === 'numeric' ? 'numeric' : 'text',
        onKeyPress: handleKeyPress,
        sx: {
          padding: '0.75rem',
          fontSize: '16px',
          fontFamily: 'inherit',
          fontWeight: '400',
          color: 'white',
          '&::placeholder': {
            color: '#8D8D8D',
            fontWeight: '500',
            opacity: '1'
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
export default TextFieldComponent;
