'use client';
// import modules
import { FC, memo } from 'react';
import { FieldProps, getIn } from 'formik';

// import MUI components
import { Box, PaperProps, TextFieldProps } from '@mui/material';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

// import MUI icons
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import { countries } from './countries';

// define custom paper
const CustomPaper = (props: PaperProps) => {
  return (
    <Paper
      {...props}
      sx={{
        fontSize: '16px',
        fontFamily: 'inherit',
        fontWeight: '500',
        boxShadow: 'none',
        borderRadius: '0.75rem',
        width: '250px',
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

  const selectedCountry = countries.find(option => option.phone === field.value) || null;

  return (
    <Autocomplete
      disabled={props.disabled}
      options={countries}
      //   getOptionLabel={option => option.label}
      noOptionsText="Country not listed"
      isOptionEqualToValue={(option, value) => value?.phone === '' || option.phone === value?.phone}
      onChange={(event: any, value: any) => form.setFieldValue(field.name, value?.phone || '')}
      value={selectedCountry}
      PaperComponent={CustomPaper}
      popupIcon={<KeyboardArrowDown />}
      renderOption={(props, option) => {
        const { key, ...optionProps } = props;
        return (
          <Box key={key} component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...optionProps}>
            <img
              loading="lazy"
              width="20"
              srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
              src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
              alt=""
            />
            {option.label} ({option.code}) +{option.phone}
          </Box>
        );
      }}
      renderInput={params => (
        <TextField
          {...params}
          placeholder={props.placeholder}
          error={error ?? Boolean(isTouched && errorMessage)}
          helperText={helperText ?? (isTouched && errorMessage)}
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <Box display="flex" alignItems="center">
                {selectedCountry && (
                  <img
                    loading="lazy"
                    width="20"
                    srcSet={`https://flagcdn.com/w40/${selectedCountry.code.toLowerCase()}.png 2x`}
                    src={`https://flagcdn.com/w20/${selectedCountry.code.toLowerCase()}.png`}
                    alt={selectedCountry.label}
                    style={{ marginRight: '0.5rem' }}
                  />
                )}
              </Box>
            )
          }}
          sx={{
            '& .MuiInputBase-input': {
              '&::placeholder': {
                color: '#8D8D8D',
                fontWeight: '500',
                opacity: '1'
              }
            },
            '& .MuiOutlinedInput-root': {
              padding: '2px',
              fontSize: '16px',
              fontFamily: 'inherit',
              fontWeight: '500',
              borderRadius: '12px',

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
