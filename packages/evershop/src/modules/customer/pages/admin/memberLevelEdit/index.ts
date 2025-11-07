import { select } from '@evershop/postgres-query-builder';
import { pool } from '../../../../../lib/postgres/connection.js';
import { setPageMetaInfo } from '../../../../cms/services/pageMetaInfo.js';
import { setContextValue } from '../../../../graphql/services/contextHelper.js';

export default async (request, response, next) => {
  try {
    const query = select();
    query.from('member_level');
    query.andWhere('member_level.uuid', '=', request.params.id);
    const memberLevel = await query.load(pool);

    if (memberLevel === null) {
      response.status(404);
      next();
    } else {
      setContextValue(request, 'memberLevelId', memberLevel.member_level_id);
      setContextValue(request, 'memberLevelUuid', memberLevel.uuid);
      setPageMetaInfo(request, {
        title: memberLevel.level_name,
        description: memberLevel.description || memberLevel.level_name
      });
      next();
    }
  } catch (e) {
    next(e);
  }
};
