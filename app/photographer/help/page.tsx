// import modules
import React from 'react';
import { Box, Stack, Toolbar } from '@mui/material';
import HelpContent from '@/components/pages/help/content';

interface HelpPageProps {}

const HelpPage: React.FC<HelpPageProps> = async props => {
  return (
    <Box className="withPadding">
      <Toolbar />
      <HelpContent />
    </Box>
  );
};

export default HelpPage;
