'use client';
// import modules
import React from 'react';
import { FieldProps, getIn } from 'formik';

// import MUI components
import { TextField, TextFieldProps } from '@mui/material';

// define formatting function
const formatNumber = (value: string) => {
  return value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

// define base input component
const CurrencyComponent: React.FC<FieldProps & TextFieldProps> = props => {
  const { error, helperText, field, form } = props;

  const isTouched = getIn(form?.touched, field?.name);
  const errorMessage = getIn(form?.errors, field?.name);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!/[0-9]/.test(e.key) && props.inputMode === 'numeric' && e.key !== 'Enter') {
      e.preventDefault();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = formatNumber(e.target.value.replace(/,/g, ''));
    form.setFieldValue(field.name, formattedValue);
  };

  return (
    <TextField
      {...field}
      {...props}
      value={formatNumber(field.value || '')}
      error={error ?? Boolean(isTouched && errorMessage)}
      helperText={helperText ?? (isTouched && errorMessage)}
      onChange={handleChange}
      inputProps={{
        ...props.inputProps,
        inputMode: props.inputMode === 'numeric' ? 'numeric' : 'text',
        onKeyPress: handleKeyPress,
        maxLength: 7,
        sx: {
          padding: '0.75rem 0',
          fontSize: '24px',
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
          borderRadius: '12px',
          '&.MuiOutlinedInput-root': {
            '& fieldset': {
              border: 'none'
            },
            '&:hover fieldset': {
              border: 'none'
            },
            '&.Mui-focused fieldset': {
              border: 'none'
            },
            '&.MuiInputBase-root': {
              paddingLeft: '0.75rem',
              paddingRight: '0.75rem'
            }
          },
          '.MuiInputAdornment-positionStart': {
            '.MuiTypography-root': {
              fontSize: '24px',
              fontWeight: 'bold',
              marginRight: 0
            }
          }
        }
      }}
      FormHelperTextProps={{
        sx: { position: 'absolute', top: '95px', fontSize: '12px' }
      }}
    />
  );
};

// export base input component
export default CurrencyComponent;
