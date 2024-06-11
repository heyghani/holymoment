// import modules
import React from 'react';
import Image from 'next/image';
import { FieldProps, getIn } from 'formik';

// import MUI components
import { Box, TextField, TextFieldProps } from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';
import { FormikSelectMenu } from '../Form.styled';

const SelectComponent: React.FC<FieldProps & TextFieldProps & SelectComponentProps> = props => {
  const { error, helperText, field, form, options } = props;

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
          fontSize: '16px', // Adjust as needed
          fontWeight: '500',
          textAlign: 'left',
          '.MuiSelect-icon': {
            width: '1rem',
            height: '1rem',
            margin: '0.3rem 0.8rem'
          },
          '.MuiSelect-select': {
            padding: '0.5rem 1rem 0.5rem 1rem'
          }
        },
        MenuProps: {
          style: {
            maxHeight: '300px',
            marginTop: '0.2rem',
            borderRadius: '0.75rem'
          }
        }
      }}
      FormHelperTextProps={{
        sx: { mt: 1, ml: 0, fontSize: '12px' } // Adjust as needed
      }}
    >
      <FormikSelectMenu value={'0'}>-- Please Select --</FormikSelectMenu>
      {options?.map((data, index) => (
        <FormikSelectMenu key={index} value={data.name}>
          <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <Image
              src={`/assets/icon/bank/${data.name.toLowerCase()}.png`}
              height={20}
              width={20}
              alt=""
              style={{ marginRight: '5px' }}
            />
            {data.name}
          </Box>
        </FormikSelectMenu>
      ))}
    </TextField>
  );
};

export default SelectComponent;
