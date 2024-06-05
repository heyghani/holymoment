// import modules
import React from 'react';
import { Box, Stack, Toolbar } from '@mui/material';
import TncContent from '@/components/pages/tnc/content';

interface TncpageProps {}

const Tncpage: React.FC<TncpageProps> = async props => {
  return (
    <Box className="withPadding">
      <TncContent />
    </Box>
  );
};

export default Tncpage;
