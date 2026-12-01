import { getCities } from '@/services';
import CreateAddressForm from '../CreateAddressForm';

const AddressesPage = async () => {
  const cities = await getCities();

  return <CreateAddressForm cities={cities} />;
};

export default AddressesPage;
