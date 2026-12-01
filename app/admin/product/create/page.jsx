import CreateProductForm from "./CreateProductForm";
import {
  getCategories,
  getCities,
  getColors,
  getFabrics,
  getSizes,
} from "@/admin/services";

const page = async () => {
  const categories = await getCategories();
  const cities = await getCities();
  const fabrics = await getFabrics();
  const colors = await getColors();
  const sizes = await getSizes();

  return (
    <div>
      <CreateProductForm
        categories={categories}
        cities={cities}
        fabrics={fabrics}
        sizes={sizes}
        colors={colors}
      />
    </div>
  );
};

export default page;
