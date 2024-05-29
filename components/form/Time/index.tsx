'use client';
// import Modules
import { FC, memo } from 'react';
import { FieldProps, getIn } from 'formik';
import dayjs, { Dayjs } from 'dayjs';

// import MUI components
import { TextFieldProps } from '@mui/material';
import { TimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

// define base date component
const TimeComponent: FC<FieldProps & TextFieldProps> = props => {
  const { error, helperText, field, form, disabled } = props;

  const isTouched = getIn(form.touched, field.name);
  const errorMessage = getIn(form.errors, field.name);

  const handleChange = (value: Dayjs | null) => {
    form.setFieldValue(field.name, value ? value.format('HH:mm:ss') : '');
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <TimePicker
        value={field.value ? dayjs(field.value, 'HH:mm:ss') : null}
        onChange={handleChange}
        disabled={disabled}
        format="HH:mm:ss"
        views={['hours', 'minutes', 'seconds']}
        ampm={false}
        slotProps={{
          textField: {
            fullWidth: true,
            name: field.name,
            error: error ?? Boolean(isTouched && errorMessage),
            helperText: helperText ?? (isTouched && errorMessage),
            placeholder: props.placeholder,
            inputProps: {
              ...props.inputProps,
              sx: {
                fontSize: '1rem',
                fontFamily: 'inherit',
                fontWeight: '500',
                padding: '0.75rem',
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
            },
            InputProps: {
              ...props.InputProps,
              sx: {
                borderRadius: '12px',
                '& .MuiOutlinedInput-root': {
                  padding: '6px',
                  fontSize: '16px',
                  fontFamily: 'inherit',
                  fontWeight: '500',
                  borderRadius: '12px',
                  '&.MuiInputBase-root': {
                    paddingLeft: '0.75rem',
                    paddingRight: '2.5rem'
                  }
                },
                '.MuiInputAdornment-positionEnd': {
                  '.MuiSvgIcon-root': {
                    width: '1rem',
                    height: '1rem'
                  }
                }
              }
            },
            InputLabelProps: {
              shrink: false,
              sx: {
                mt: 0.5,
                fontSize: '16px',
                fontFamily: 'inherit',
                fontWeight: '500',
                color: '#536580'
              }
            },
            FormHelperTextProps: {
              sx: { mt: 1, ml: 0, fontSize: '12px' }
            },
            onBlur: field.onBlur,
            sx: {
              button: { marginRight: '0' }
            }
          },
          desktopPaper: {
            sx: {
              '& .MuiPickersDay-root': {
                '&.Mui-selected': {
                  color: '#FFF'
                }
              },
              '& .MuiPickersDay-root:hover': {
                background: '#00000014',
                color: '#536580'
              },
              '& .MuiPickersYear-yearButton': {
                fontSize: '14px',
                '&.Mui-selected': {
                  color: '#FFF'
                }
              }
            }
          }
        }}
      />
    </LocalizationProvider>
  );
};

// export base time component
export default memo(TimeComponent);
