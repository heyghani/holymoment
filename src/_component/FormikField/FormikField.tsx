'use client';

import { FormikFieldProps, FormikFieldType } from './FormikField.types';
import { useField } from 'formik';
import React from 'react';
import TextField from '../TextField/TextField';

const FormikField: React.FC<FormikFieldProps> = ({ fieldType, name, fieldValidation, onChange, ...props }) => {
  const [field, meta, helpers] = useField({ name, validate: fieldValidation });
  const { onBlur } = field;
  const { setValue, setTouched } = helpers;

  const handleOnChange = (e: any) => {
    const value = e.target.value;

    setValue(value);
    if (onChange) {
      onChange(value);
    }
  };

  const handleOnBlur = (e?: any) => {
    if (fieldType === FormikFieldType.TextField) {
      const value = e?.target.value;
      setValue(value?.toString().trim().replace(/  +/g, ' '));
    }
    return onBlur(e);
  };

  let Component;

  switch (fieldType) {
    case FormikFieldType.TextField:
      Component = TextField;
      break;
    default:
      Component = TextField;
  }

  const htmlAttributes = {
    ...props.htmlAttributes,
    name,
    id: name
  };

  return (
    <Component
      {...props}
      value={field.value}
      onChange={handleOnChange}
      onBlur={handleOnBlur}
      errMsg={meta.touched && meta.error ? meta.error : undefined}
      htmlAttributes={htmlAttributes}
    />
  );
};

export default FormikField;
