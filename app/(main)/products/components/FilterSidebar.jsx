import CategoryFilter from './filters/CategoryFilter';
import PriceFilter from './filters/PriceFilter';
import SizeFilter from './filters/SizeFilter';
import ColorFilter from './filters/ColorFilter';
import FabricFilter from './filters/FabricFilter';
import DynamicAttributeFilter from './filters/DynamicAttributeFilter';
import SpecialFilter from './filters/SpecialFilter';

export default function FilterSidebar({ filters }) {
  return (
    <div className="bg-white rounded-3xl p-5">
      <h2 className="text-sm font-semibold text-primary mb-1">فیلترها</h2>
      <div className="divide-y divide-gray-200">
        <CategoryFilter categories={filters.categories} />
        <PriceFilter range={filters.price_range} />
        <SizeFilter sizes={filters.sizes} />
        <ColorFilter colors={filters.colors} />
        <FabricFilter fabrics={filters.fabrics} />
        <DynamicAttributeFilter attributes={filters.attributes} />
        <SpecialFilter />
      </div>
    </div>
  );
}
