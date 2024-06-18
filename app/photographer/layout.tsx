// import modules
import React from 'react';
import { Box } from '@mui/material';
import DashboardLayoutContent from '@/components/layouts/Photographer/LayoutContent';

// import service
import { accountSettingService } from '@/libs/services';
import { IResponseAccountSetting } from '@/libs/interfaces/common';

const fetchAccountSetting = async () => {
  const res = await accountSettingService();
  return res;
};

interface DashboardLayoutPageProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutPageProps> = async props => {
  const accSetting = await fetchAccountSetting();

  return (
    <>
      <DashboardLayoutContent accSetting={accSetting.data?.account_setting as IResponseAccountSetting}>
        {props.children}
      </DashboardLayoutContent>
    </>
  );
};

export default DashboardLayout;
