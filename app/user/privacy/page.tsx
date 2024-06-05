// import modules
import React from 'react';
import { Box, Stack, Toolbar } from '@mui/material';
import PrivacyContent from '@/components/pages/privacy/content';

interface PrivacypageProps {}

const Privacypage: React.FC<PrivacypageProps> = async props => {
  return (
    <Box className="withPadding">
      <PrivacyContent />
    </Box>
  );
};

export default Privacypage;
