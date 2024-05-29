// import modules
import { styled } from '@mui/material/styles';
import Box, { BoxProps } from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';

interface PropsFormInput extends BoxProps {
  spacer?: boolean;
}

const shouldForwardProp = <CustomProps extends Record<string, unknown>>(
  props: Array<keyof CustomProps>,
  prop: PropertyKey
): boolean => {
  return !props.includes(prop as string);
};

// ================================ FORMIK ================================ //

export const FormikSelectPlaceholder = styled(InputLabel)(({ theme }) => ({
  fontSize: '0.75rem',
  opacity: '1',
  fontWeight: '500',
  color: '#536580',
  marginTop: '-2px'
}));

export const FormikSelectMenu = styled(MenuItem)(({ theme }) => ({
  fontSize: '0.75rem',
  '&.Mui-selected': {
    background: '#00000014'
  },
  '&.Mui-selected:focus': {
    background: '#00000014'
  },
  '&.Mui-selected:hover': {
    background: '#00000014'
  }
}));
