import { getCities } from '@/services';
import RouteModal from '../RouteModal';
import CreateAddressForm from '../../CreateAddressForm';

const InterceptedCreateAddress = async () => {
  const cities = await getCities();

  return (
    <RouteModal title='افزودن آدرس جدید'>
      <CreateAddressForm cities={cities} />
    </RouteModal>
  );
};

export default InterceptedCreateAddress;
