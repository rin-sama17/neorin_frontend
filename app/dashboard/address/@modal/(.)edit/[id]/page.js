import { getAddress, getCities } from '@/services';
import RouteModal from '../../RouteModal';
import UpdateAddressForm from '@/dashboard/address/UpdateAddressForm';

const InterceptedEditAddress = async ({ params }) => {
  const address = await getAddress(params.id);
  const cities = await getCities();

  return (
    <RouteModal title='ویرایش آدرس'>
      <UpdateAddressForm cities={cities} address={address} />
    </RouteModal>
  );
};

export default InterceptedEditAddress;
