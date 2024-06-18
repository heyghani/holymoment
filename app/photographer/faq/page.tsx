// import modules
import React from 'react';
import { Box } from '@mui/material';
import FaqContent from '@/components/pages/faq/content';

// import service
import { FAQService } from '@/libs/services';
import { IResponseFAQ } from '@/libs/interfaces/common';

const fetchFAQ = async () => {
  const res = await FAQService();
  return res;
};

interface FaqPageProps {}

const FaqPage: React.FC<FaqPageProps> = async props => {
  const faqContent = await fetchFAQ();

  return (
    <Box className="withPadding">
      <FaqContent content={faqContent.data?.faq} />
    </Box>
  );
};

export default FaqPage;
