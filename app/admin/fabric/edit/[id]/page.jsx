import {
  getCategories,
  getColors,
  getFabric,
  getProducts,
} from "@/admin/services";
import React from "react";
import UpdateFabricForm from "./UpdateFabricForm";

const page = async ({ params }) => {
  let { id } = await params;
  const fabric = await getFabric(id);
  const products = await getProducts();
  const categories = await getCategories();
  const colors = await getColors();
  return (
    <UpdateFabricForm
      categories={categories}
      colors={colors}
      products={products}
      fabric={fabric.data}
    />
  );
};

export default page;
