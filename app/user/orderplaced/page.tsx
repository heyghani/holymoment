'use client';
// import modules
import React from 'react';

// import services
import { downloadService } from '@/libs/services';
import OrderPlacedList from '@/components/pages/user/orderplaced/list';
import { useSearchParams } from 'next/navigation';

const fetchPurchasedPhoto = async (session_id: string) => {
  const res = await downloadService.viewTransaction(session_id);
  return res;
};

interface OrderPlacePageProps {
  searchParams: {
    session_id: string;
  };
}

const OrderPlacedPage: React.FC<OrderPlacePageProps> = async props => {
  const searchParams = useSearchParams();
  const purchasedPhoto = await fetchPurchasedPhoto(searchParams.get('session_id')!);
  return <OrderPlacedList purchasedPhoto={purchasedPhoto.data?.view_transaction} />;
};

export default OrderPlacedPage;
