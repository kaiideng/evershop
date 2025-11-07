import { Card } from '@components/admin/Card.js';
import { ProductSelector } from '@components/admin/ProductSelector.js';
import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';

interface BundleProduct {
  product: {
    uuid: string;
    name: string;
    sku: string;
  };
}

const Products: React.FC<{
  bundle?: {
    products?: BundleProduct[];
  };
}> = ({ bundle }) => {
  const { register, setValue } = useFormContext();
  
  const [selectedProducts, setSelectedProducts] = useState(
    bundle?.products?.map(p => ({ uuid: p.product.uuid, name: p.product.name, sku: p.product.sku })) || []
  );
  
  const handleSelectProduct = (product) => {
    const newSelectedProducts = [...selectedProducts, product];
    setSelectedProducts(newSelectedProducts);
    setValue('products', newSelectedProducts.map(p => p.uuid));
  };
  
  const handleUnSelectProduct = (product) => {
    const newSelectedProducts = selectedProducts.filter(p => p.uuid !== product.uuid);
    setSelectedProducts(newSelectedProducts);
    setValue('products', newSelectedProducts.map(p => p.uuid));
  };
  
  return (
    <Card title="Products">
      <div className="mb-5">
        <ProductSelector
          selectedProducts={selectedProducts}
          onSelect={handleSelectProduct}
          onUnSelect={handleUnSelectProduct}
        />
      </div>
      
      {selectedProducts.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Selected Products</h3>
          <table className="listing">
            <thead>
              <tr>
                <th>Name</th>
                <th>SKU</th>
              </tr>
            </thead>
            <tbody>
              {selectedProducts.map(product => (
                <tr key={product.uuid}>
                  <td>{product.name}</td>
                  <td>{product.sku}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};

export default Products;

export const layout = {
  areaId: 'leftSide',
  sortOrder: 20
};
