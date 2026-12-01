import SuccessPayment from "./SuccessPayment";

export default async function Page({ searchParams }) {
  const { Status, Authority } = await searchParams;

  return (
    <div className="container py-20 text-center">
      <SuccessPayment authority={Authority} Status={Status} />
    </div>
  );
}
