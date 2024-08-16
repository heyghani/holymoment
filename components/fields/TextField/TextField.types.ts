import { SxProps } from '@mui/material';
import React, { InputHTMLAttributes } from 'react';

export interface TextFieldProps {
  // type: TypeOptions;
  sx?: SxProps;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  value?: string;
  errMsg?: string;
  helperText?: React.ReactNode;
  adornmentFrontLabel?: JSX.Element;
  adornmentEndLabel?: JSX.Element;
  onChange?: (e: any) => void;
  onClick?: (e: any) => void;
  size?: 'small' | 'medium' | 'large';
  htmlAttributes?: InputHTMLAttributes<object>; // set htmlAttributes see more on https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attributes
  type?: React.InputHTMLAttributes<unknown>['type'];
  name?: string;
  id?: string;
  inputMode?: 'email' | 'search' | 'tel' | 'text' | 'url' | 'none' | 'numeric' | 'decimal' | undefined;
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}
