// import modules
import React from 'react';
import { FieldProps, getIn } from 'formik';

// import MUI components
import { TextField, TextFieldProps } from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';

// import styles
import { FormikSelectMenu, FormikSelectPlaceholder } from '@/components/form/Form.styled';

const SelectComponent: React.FC<FieldProps & TextFieldProps & SelectComponentProps> = props => {
  const { error, helperText, field, form, placeholder, options } = props;

  const isTouched = getIn(form.touched, field.name);
  const errorMessage = getIn(form.errors, field.name);

  return (
    <TextField
      {...field}
      {...props}
      select
      value={props.value ?? ''}
      error={error ?? Boolean(isTouched && errorMessage)}
      helperText={helperText ?? (isTouched && errorMessage)}
      SelectProps={{
        IconComponent: KeyboardArrowDown,
        sx: {
          borderRadius: '12px', // Adjust as needed
          background: '#F8F9FD',
          padding: '8px',
          color: '#536580',
          fontSize: '14px', // Adjust as needed
          fontWeight: '500',
          textAlign: 'left',
          '&.MuiOutlinedInput-root': {
            '& fieldset': {
              border: '1px solid #EFF1F4'
            },
            '&:hover fieldset': {
              border: '1px solid #536580'
            },
            '&.Mui-focused fieldset': {
              border: '1px solid #01C3FF'
            }
          },
          '.MuiSelect-icon': {
            fill: '#01C3FF !important',
            width: '1rem',
            height: '1rem',
            margin: '0.3rem 0.8rem'
          },
          '.MuiSelect-select': {
            padding: '0.5315rem 1rem 0.5315rem 0.1rem'
          }
        },
        MenuProps: {
          style: {
            maxHeight: '275px',
            maxWidth: '300px',
            marginTop: '0.2rem',
            borderRadius: '12px'
          }
        }
      }}
      FormHelperTextProps={{
        sx: { mt: 1, ml: 0, fontSize: '12px' } // Adjust as needed
      }}
    >
      <option value={0}>-- Select --</option>
      {options?.map((data: any, index: number) => (
        <option key={index} value={data.id}>
          {data.name}
        </option>
      ))}
    </TextField>
  );
};

export default SelectComponent;
