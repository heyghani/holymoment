// import modules
import React from 'react';
import { FieldProps, getIn } from 'formik';

// import MUI components
import { TextField, TextFieldProps } from '@mui/material';

// define base text area component
const TextAreaComponent: React.FC<FieldProps & TextFieldProps> = props => {
  const { error, helperText, field, form, minRows, maxRows } = props;

  const isTouched = getIn(form?.touched, field?.name);
  const errorMessage = getIn(form?.errors, field?.name);

  return (
    <TextField
      {...field}
      {...props}
      multiline
      error={error ?? Boolean(isTouched && errorMessage)}
      helperText={helperText ?? (isTouched && errorMessage)}
      inputProps={{
        ...props.inputProps,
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

// export base text area component
export default TextAreaComponent;
