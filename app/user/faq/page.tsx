// import modules
import React from 'react';
import { Box, Stack, Toolbar } from '@mui/material';
import FaqContent from '@/components/pages/faq/content';

interface FaqPageProps {}

const FaqPage: React.FC<FaqPageProps> = async props => {
  return (
    <Box className="withPadding">
      <FaqContent />
    </Box>
  );
};

export default FaqPage;
