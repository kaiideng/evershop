import { select, insert, update, remove } from '@evershop/postgres-query-builder';
import { camelCase } from '../../../../../lib/util/camelCase.js';

export default {
  Bundle: {
    price: (bundle) => {
      return {
        regular: {
          value: bundle.price,
          text: `$${bundle.price.toFixed(2)}`
        }
      };
    },
    specialPrice: (bundle) => {
      if (!bundle.specialPrice) {
        return null;
      }
      return {
        value: bundle.specialPrice,
        text: `$${bundle.specialPrice.toFixed(2)}`
      };
    },
    products: async (bundle, _, { pool }) => {
      const bundleProducts = await select()
        .from('bundle_product')
        .where('bundle_id', '=', bundle.bundleId)
        .execute(pool);
      
      return Promise.all(bundleProducts.map(async (bp) => {
        const product = await select()
          .from('product')
          .where('product_id', '=', bp.product_id)
          .load(pool);
        
        return {
          bundleProductId: bp.bundle_product_id,
          bundleId: bp.bundle_id,
          productId: bp.product_id,
          qty: bp.qty,
          product: camelCase(product)
        };
      }));
    }
  },
  Query: {
    bundles: async (_, { filters = [] }, { pool }) => {
      const query = select().from('bundle');
      // TODO: Implement filters
      const bundles = await query.execute(pool);
      const total = await query.clone().count().load(pool);
      
      return {
        items: bundles.map(camelCase),
        total: total.count
      };
    },
    bundle: async (_, { id }, { pool }) => {
      const bundle = await select()
        .from('bundle')
        .where('bundle_id', '=', id)
        .load(pool);
      
      return bundle ? camelCase(bundle) : null;
    },
    bundleBySku: async (_, { sku }, { pool }) => {
      const bundle = await select()
        .from('bundle')
        .where('sku', '=', sku)
        .load(pool);
      
      return bundle ? camelCase(bundle) : null;
    }
  },
  Mutation: {
    createBundle: async (_, { input }, { pool }) => {
      const bundle = await insert('bundle')
        .given(input)
        .execute(pool);
      
      return camelCase(bundle);
    },
    updateBundle: async (_, { id, input }, { pool }) => {
      const bundle = await update('bundle')
        .given(input)
        .where('bundle_id', '=', id)
        .execute(pool);
      
      return camelCase(bundle);
    },
    deleteBundle: async (_, { id }, { pool }) => {
      await remove('bundle')
        .where('bundle_id', '=', id)
        .execute(pool);
      
      return true;
    },
    addProductToBundle: async (_, { bundleId, productId, qty }, { pool }) => {
      const bundleProduct = await insert('bundle_product')
        .given({
          bundle_id: bundleId,
          product_id: productId,
          qty: qty || 1
        })
        .execute(pool);
      
      return {
        bundleProductId: bundleProduct.bundle_product_id,
        bundleId: bundleProduct.bundle_id,
        productId: bundleProduct.product_id,
        qty: bundleProduct.qty
      };
    },
    removeProductFromBundle: async (_, { bundleId, productId }, { pool }) => {
      await remove('bundle_product')
        .where('bundle_id', '=', bundleId)
        .and('product_id', '=', productId)
        .execute(pool);
      
      return true;
    }
  }
};
