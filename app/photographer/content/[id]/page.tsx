'use client';
// import modules
import React from 'react';
import { Container, Grid, Tab, Tabs } from '@mui/material';
import { CloudArrowUp, DownloadSimple } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

// import components
import ContentDetail from '@/components/pages/photographer/content/contentDetail';

interface ContentDetailParam {
  params: {
    id: string;
  };
}

const ContentPage: React.FC<ContentDetailParam> = props => {
  const router = useRouter();

  const [value, setValue] = React.useState(0);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    router.push('/photographer/content/download');
  };

  return (
    <Container className="withPadding" maxWidth={false}>
      <Grid container>
        <Grid item xs={12} mt={6} mb={3}>
          <h1>CONTENT STATUS</h1>
        </Grid>
        <Grid item xs={12} sx={{ borderBottom: '1px solid #FFFFFF33' }}>
          <Tabs value={value} onChange={handleChange}>
            <Tab icon={<CloudArrowUp size={24} />} iconPosition="start" label="UPLOADED" />
            <Tab icon={<DownloadSimple size={24} />} iconPosition="start" label="DOWNLOADED" />
          </Tabs>
        </Grid>
      </Grid>
      <Container className="contentWrapper" maxWidth={false} sx={{ p: '0 !important' }}>
        <ContentDetail id={props.params.id} />
      </Container>
    </Container>
  );
};

export default ContentPage;
