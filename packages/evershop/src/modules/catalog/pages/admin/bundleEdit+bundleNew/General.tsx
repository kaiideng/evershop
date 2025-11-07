import { Card } from '@components/admin/Card.js';
import Area from '@components/common/Area.js';
import { InputField } from '@components/common/form/InputField.js';
import { NumberField } from '@components/common/form/NumberField.js';
import { SelectField } from '@components/common/form/SelectField.js';
import { TextareaField } from '@components/common/form/TextareaField.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
import { useFormContext } from 'react-hook-form';

const General: React.FC<{
  bundle?: {
    name?: string;
    sku?: string;
    description?: string;
    price?: number;
    specialPrice?: number;
    status?: number;
    inventoryRule?: string;
    allowDiscount?: number;
  };
  setting: {
    storeCurrency: string;
  };
}> = ({ bundle, setting }) => {
  const { register, watch, setValue } = useFormContext();
  
  return (
    <Card title="General">
      <div className="grid grid-cols-2 gap-5">
        <div className="col-span-2">
          <InputField
            name="name"
            label="Name"
            placeholder="Enter bundle name"
            defaultValue={bundle?.name}
            required
            helperText={_('Bundle name is required')}
          />
        </div>
        
        <div className="col-span-2">
          <TextareaField
            name="description"
            label="Description"
            placeholder="Enter bundle description"
            defaultValue={bundle?.description}
            rows={5}
          />
        </div>
        
        <div>
          <InputField
            name="sku"
            label="SKU"
            placeholder="Enter SKU"
            defaultValue={bundle?.sku}
            required
            helperText={_('SKU must be unique')}
          />
        </div>
        
        <div>
          <NumberField
            name="price"
            placeholder="Enter price"
            label={`Price`}
            defaultValue={bundle?.price}
            unit={setting.storeCurrency}
            min={0}
            required
          />
        </div>
        
        <div>
          <NumberField
            name="specialPrice"
            placeholder="Enter special price"
            label={`Special Price`}
            defaultValue={bundle?.specialPrice}
            unit={setting.storeCurrency}
            min={0}
          />
        </div>
        
        <div>
          <SelectField
            name="inventoryRule"
            label="Inventory Rule"
            defaultValue={bundle?.inventoryRule || 'lowest'}
            options={[
              { value: 'lowest', label: 'Use lowest product inventory' },
              { value: 'sum', label: 'Sum of all products inventory' },
              { value: 'custom', label: 'Custom inventory' }
            ]}
          />
        </div>
        
        <div>
          <SelectField
            name="allowDiscount"
            label="Allow Discount"
            defaultValue={bundle?.allowDiscount || 1}
            options={[
              { value: 1, label: 'Yes' },
              { value: 0, label: 'No' }
            ]}
          />
        </div>
        
        <div>
          <SelectField
            name="status"
            label="Status"
            defaultValue={bundle?.status || 1}
            options={[
              { value: 1, label: 'Enabled' },
              { value: 0, label: 'Disabled' }
            ]}
          />
        </div>
      </div>
    </Card>
  );
};

export default General;

export const layout = {
  areaId: 'leftSide',
  sortOrder: 10
};
