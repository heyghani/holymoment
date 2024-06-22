'use client';
// import modules
import React, { Suspense } from 'react';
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

const DashboardLayout: React.FC<DashboardLayoutPageProps> = props => {
  const [userSetting, setUserSetting] = React.useState<IResponseAccountSetting | null>(null);

  React.useEffect(() => {
    const fetchData = async () => {
      const [settingProfile] = await Promise.all([fetchAccountSetting()]);
      setUserSetting(settingProfile.data?.account_setting ? settingProfile.data?.account_setting : null);
    };

    fetchData();
  }, []);

  return (
    <Suspense fallback={<div></div>}>
      {userSetting ? <DashboardLayoutContent accSetting={userSetting}>{props.children}</DashboardLayoutContent> : <></>}
    </Suspense>
  );
};

export default DashboardLayout;
