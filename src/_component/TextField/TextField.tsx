'use client';

import React from 'react';
import { TextFieldProps } from './TextField.types';
import styles from './TextField.module.css';
import { TextField, InputAdornment, withStyles } from '@mui/material';

const TextFieldComponent: React.FC<TextFieldProps> = props => {
  const { errMsg, type, placeholder, disabled, value, size } = props;
  const { adornmentFrontLabel, adornmentEndLabel, onBlur, onChange, onClick, name, id } = props;
  let { htmlAttributes } = props;
  let inputType = '';
  let inputArgs = {};

  // set text field height by size
  // let height;
  // switch (size) {
  //   case 'small':
  //     height = 40;
  //     break;

  //   case 'medium':
  //     height = 46;
  //     break;

  //   case 'large':
  //   default:
  //     height = 56;
  //     break;
  // }

  switch (type) {
    case 'password':
      inputType = 'password';
      break;
    case 'number':
      inputType = 'number';
      break;
    default:
      inputType = 'text';
  }

  const InputProps = {
    ...inputArgs,
    startAdornment: adornmentFrontLabel && <InputAdornment position="start">{adornmentFrontLabel}</InputAdornment>,
    endAdornment: adornmentEndLabel && <InputAdornment position="end">{adornmentEndLabel}</InputAdornment>
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!/[0-9]/.test(e.key) && props.inputMode === 'numeric' && e.key !== 'Enter') {
      e.preventDefault();
    }
  };

  const styleTextProps = {
    className: styles.textfield,
    type: inputType, // set html input type
    placeholder,
    variant: 'standard' as const,
    disabled,
    error: !!errMsg,
    value,
    helperText: errMsg ? errMsg : props.helperText,
    onBlur,
    onChange,
    onClick,
    inputProps: { ...htmlAttributes, inputMode: props.inputMode, onKeyPress: handleKeyPress }, // set html attributes
    InputProps, // set adornment and mask
    name,
    id
  };

  return <TextField {...styleTextProps} />;
};

export default TextFieldComponent;
