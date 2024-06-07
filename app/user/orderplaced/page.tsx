// import modules
import React from 'react';
import DownloadListContent from '@/components/pages/user/download/list';

// import services
import { downloadService } from '@/libs/services';
import OrderPlacedList from '@/components/pages/user/orderplaced/list';

const fetchPurchasedPhoto = async (promo_code: string = '') => {
  const res = await downloadService.getPurchasedPhoto(0);
  return (
    res.data?.download || {
      image: [],
      page: 0,
      lastPage: 1,
      total: 0
    }
  );
};

const OrderPlacedPage = async () => {
  const purchasedPhoto = await fetchPurchasedPhoto();
  return <OrderPlacedList purchasedPhoto={purchasedPhoto} />;
};

export default OrderPlacedPage;
