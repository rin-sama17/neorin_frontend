import CheckoutPage from "./CheckoutForm";
import { getAddresses, getCities } from "@/services";

const page = async () => {
  const cities = await getCities();
  const addresses = await getAddresses();
  return <CheckoutPage addresses={addresses} cities={cities} />;
};

export default page;
