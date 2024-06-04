'use client';
// import modules
import React from 'react';
import { Container, Grid, Tab, Tabs } from '@mui/material';
import { CloudArrowUp, DownloadSimple } from '@phosphor-icons/react';

// import components
import UploadContentComponent from '@/components/pages/photographer/content/uploaded';
import DownloadContentComponent from '@/components/pages/photographer/content/downloaded';

// import context
import { StoreContext } from '@/contexts/context';

const ContentPage = () => {
  const { state, actions } = React.useContext(StoreContext);

  const [value, setValue] = React.useState(0);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    if (value > 0) {
      actions.CLEAR_STATE();
    }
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
        {value === 0 ? <UploadContentComponent /> : <DownloadContentComponent />}
      </Container>
    </Container>
  );
};

export default ContentPage;
