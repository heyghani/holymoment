'use client';
// import modules
import React, { Suspense } from 'react';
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

const DashboardLayout: React.FC<DashboardLayoutPageProps> = props => {
  const [userData, setUserData] = React.useState<IResponseUser | null>(null);
  const [userSetting, setUserSetting] = React.useState<IResponseAccountSetting | null>(null);

  React.useEffect(() => {
    const fetchData = async () => {
      const [userProfile, settingProfile] = await Promise.all([fetchProfile(), fetchAccountSetting()]);
      setUserData(userProfile.data?.user ? userProfile.data?.user : null);
      setUserSetting(settingProfile.data?.account_setting ? settingProfile.data?.account_setting : null);
    };

    fetchData();
  }, []);

  return (
    <Suspense fallback={<div></div>}>
      {userData && userSetting ? (
        <DashboardLayoutContent userProfile={userData} accSetting={userSetting}>
          {props.children}
        </DashboardLayoutContent>
      ) : (
        <></>
      )}
    </Suspense>
  );
};

export default DashboardLayout;
