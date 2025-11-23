import { ProductAccordionList } from '../../components/ProductAccordionList';

export default function AdminProducts() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm">
        <div>
          <h1 className="text-xl font-semibold">Products</h1>
          <p className="text-sm text-gray-600">Build products with multi-image upload and tags.</p>
        </div>
        <button className="rounded bg-blue-600 px-4 py-2 text-sm text-white">Add product</button>
      </div>
      <ProductAccordionList />
    </div>
  );
}
