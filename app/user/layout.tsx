// import modules
import React from 'react';
import { Box } from '@mui/material';
import DashboardLayoutContent from '@/components/layouts/User/LayoutContent';

// import service
import { userProfileService, accountSettingService } from '@/libs/services';
import { IResponseAccountSetting, IResponseUser } from '@/libs/interfaces/common';

const fetchProfile = async () => {
  const res = await userProfileService();
  return res;
};

const fetchAccountSetting = async () => {
  const res = await accountSettingService();
  return res;
};

interface DashboardLayoutPageProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutPageProps> = async props => {
  const userProfile = await fetchProfile();
  const accSetting = await fetchAccountSetting();

  return (
    <>
      <DashboardLayoutContent
        userProfile={userProfile.data?.user as IResponseUser}
        accSetting={accSetting.data?.account_setting as IResponseAccountSetting}
      >
        {props.children}
      </DashboardLayoutContent>
    </>
  );
};

export default DashboardLayout;
