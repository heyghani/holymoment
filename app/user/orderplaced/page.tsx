// import modules
import React from 'react';

// import services
import { downloadService } from '@/libs/services';
import OrderPlacedList from '@/components/pages/user/orderplaced/list';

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
  const purchasedPhoto = await fetchPurchasedPhoto(props.searchParams.session_id);
  return <OrderPlacedList purchasedPhoto={purchasedPhoto.data?.view_transaction} />;
};

export default OrderPlacedPage;
