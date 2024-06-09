'use client';
// import modules
import { FC, memo } from 'react';
import { FieldProps, getIn } from 'formik';

// import MUI components
import { PaperProps, TextFieldProps } from '@mui/material';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

// import MUI icons
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';

// define custom paper
const CustomPaper = (props: PaperProps) => {
  return (
    <Paper
      {...props}
      style={{
        fontSize: '16px',
        fontFamily: 'inherit',
        fontWeight: '500'
      }}
      sx={{
        boxShadow: 'none',
        borderRadius: '0.75rem',
        maxHeight: '300px',
        '& .MuiAutocomplete-listbox': {
          padding: 0,
          "& .MuiAutocomplete-option[aria-selected='true']": {
            background: '#00000014',
            '&.Mui-focused': {
              background: '#00000014'
            }
          }
        }
      }}
    />
  );
};

// define autocomplete input component
const AutocompleteInput: FC<FieldProps & TextFieldProps & AutocompletedProps> = props => {
  const { error, helperText, field, form, options } = props;

  const isTouched = getIn(form.touched, field.name);
  const errorMessage = getIn(form.errors, field.name);

  return (
    <Autocomplete
      disabled={props.disabled}
      multiple
      options={options}
      getOptionLabel={option => option.name}
      noOptionsText="Event not listed"
      onChange={(event: any, value: any) => {
        form.setFieldValue(
          field.name,
          value.map((val: any) => val.name)
        );
      }}
      value={options.filter(option => field.value.includes(option.name || option))}
      PaperComponent={CustomPaper}
      popupIcon={<KeyboardArrowDown />}
      renderInput={params => (
        <TextField
          {...params}
          placeholder={form.values[field.name].length > 0 ? '' : props.placeholder}
          error={error ?? Boolean(isTouched && errorMessage)}
          helperText={helperText ?? (isTouched && errorMessage)}
          sx={{
            '& .MuiInputBase-input': {
              '&::placeholder': {
                color: '#8D8D8D',
                fontWeight: '500',
                opacity: '1'
              }
            },
            '& .MuiOutlinedInput-root': {
              fontSize: '16px',
              fontFamily: 'inherit',
              fontWeight: '500',
              borderRadius: '12px',
              padding: '2px',
              '&.MuiInputBase-root': {
                paddingLeft: '0.75rem',
                paddingRight: '2.5rem'
              }
            },

            '& .MuiButtonBase-root': {
              position: 'relative',
              top: '0',
              right: '0.6rem'
            },
            '.MuiSvgIcon-root': {
              width: '1rem',
              height: '1rem'
            }
          }}
          FormHelperTextProps={{
            sx: { mt: 1, ml: 0, fontSize: '12px' }
          }}
        />
      )}
    />
  );
};

// export autocomplete input component
export default memo(AutocompleteInput);
