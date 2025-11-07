import { select } from '@evershop/postgres-query-builder';
import { pool } from '../../../../../lib/postgres/connection.js';
import { setPageMetaInfo } from '../../../../cms/services/pageMetaInfo.js';
import { setContextValue } from '../../../../graphql/services/contextHelper.js';

export default async (request, response, next) => {
  try {
    const query = select();
    query.from('bundle');
    query.andWhere('bundle.uuid', '=', request.params.id);
    const bundle = await query.load(pool);

    if (bundle === null) {
      response.status(404);
      next();
    } else {
      setContextValue(request, 'bundleId', bundle.bundle_id);
      setContextValue(request, 'bundleUuid', bundle.uuid);
      setPageMetaInfo(request, {
        title: bundle.name,
        description: bundle.description || bundle.name
      });
      next();
    }
  } catch (e) {
    next(e);
  }
};
