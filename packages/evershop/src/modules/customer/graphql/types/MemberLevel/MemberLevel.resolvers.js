import { select, insert, update, remove } from '@evershop/postgres-query-builder';
import { camelCase } from '../../../../../lib/util/camelCase.js';

export default {
  MemberLevel: {
    conditions: async (memberLevel, _, { pool }) => {
      const conditions = await select()
        .from('member_level_condition')
        .where('member_level_id', '=', memberLevel.memberLevelId)
        .execute(pool);
      return conditions.map(camelCase);
    },
    benefits: async (memberLevel, _, { pool }) => {
      const benefits = await select()
        .from('member_level_benefit')
        .where('member_level_id', '=', memberLevel.memberLevelId)
        .execute(pool);
      return benefits.map(camelCase);
    },
    stats: async (memberLevel, _, { pool }) => {
      const stats = await select()
        .from('member_level_stats')
        .where('member_level_id', '=', memberLevel.memberLevelId)
        .load(pool);
      return stats ? camelCase(stats) : null;
    }
  },
  Query: {
    memberLevels: async (_, { filters = [] }, { pool }) => {
      const query = select().from('member_level');
      // TODO: Implement filters
      const memberLevels = await query.execute(pool);
      const total = await query.clone().count().load(pool);
      
      return {
        items: memberLevels.map(camelCase),
        total: total.count
      };
    },
    memberLevel: async (_, { id }, { pool }) => {
      const memberLevel = await select()
        .from('member_level')
        .where('member_level_id', '=', id)
        .load(pool);
      
      return memberLevel ? camelCase(memberLevel) : null;
    },
    memberLevelByUuid: async (_, { uuid }, { pool }) => {
      const memberLevel = await select()
        .from('member_level')
        .where('uuid', '=', uuid)
        .load(pool);
      
      return memberLevel ? camelCase(memberLevel) : null;
    }
  },
  Mutation: {
    createMemberLevel: async (_, { input }, { pool }) => {
      const memberLevel = await insert('member_level')
        .given(input)
        .execute(pool);
      
      // Create default stats for the new level
      await insert('member_level_stats')
        .given({
          member_level_id: memberLevel.member_level_id,
          member_count: 0,
          benefit_usage: '{}'
        })
        .execute(pool);
      
      return camelCase(memberLevel);
    },
    updateMemberLevel: async (_, { id, input }, { pool }) => {
      const memberLevel = await update('member_level')
        .given(input)
        .where('member_level_id', '=', id)
        .execute(pool);
      
      return camelCase(memberLevel);
    },
    deleteMemberLevel: async (_, { id }, { pool }) => {
      await remove('member_level')
        .where('member_level_id', '=', id)
        .execute(pool);
      
      return true;
    },
    addMemberLevelCondition: async (_, { input }, { pool }) => {
      const condition = await insert('member_level_condition')
        .given(input)
        .execute(pool);
      
      return camelCase(condition);
    },
    updateMemberLevelCondition: async (_, { id, input }, { pool }) => {
      const condition = await update('member_level_condition')
        .given(input)
        .where('condition_id', '=', id)
        .execute(pool);
      
      return camelCase(condition);
    },
    deleteMemberLevelCondition: async (_, { id }, { pool }) => {
      await remove('member_level_condition')
        .where('condition_id', '=', id)
        .execute(pool);
      
      return true;
    },
    addMemberLevelBenefit: async (_, { input }, { pool }) => {
      const benefit = await insert('member_level_benefit')
        .given(input)
        .execute(pool);
      
      return camelCase(benefit);
    },
    updateMemberLevelBenefit: async (_, { id, input }, { pool }) => {
      const benefit = await update('member_level_benefit')
        .given(input)
        .where('benefit_id', '=', id)
        .execute(pool);
      
      return camelCase(benefit);
    },
    deleteMemberLevelBenefit: async (_, { id }, { pool }) => {
      await remove('member_level_benefit')
        .where('benefit_id', '=', id)
        .execute(pool);
      
      return true;
    }
  }
};
