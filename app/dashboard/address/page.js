'use client';
import AddressList from './AddressList';
import { useAddressRequest } from '@/hooks/useAddressRequest';

const AddressesPage = () => {
  const { addresses } = useAddressRequest();

  return <AddressList addresses={addresses} />;
};

export default AddressesPage;
