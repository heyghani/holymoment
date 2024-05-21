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
        onKeyPress: handleKeyPress
      }}
      InputProps={{
        ...props.InputProps
      }}
    />
  );
};

// export base input component
export default TextFieldComponent;
