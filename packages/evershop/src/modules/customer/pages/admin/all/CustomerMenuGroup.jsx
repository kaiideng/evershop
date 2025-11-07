import { NavigationItemGroup } from '@components/admin/NavigationItemGroup';
import { UsersIcon } from '@heroicons/react/24/solid';
import { TrophyIcon } from '@heroicons/react/24/solid';
import PropTypes from 'prop-types';
import React from 'react';

export default function CustomerMenuGroup({ customerGrid, memberLevelGrid }) {
  return (
    <NavigationItemGroup
      id="customerMenuGroup"
      name="Customer"
      items={[
        {
          Icon: UsersIcon,
          url: customerGrid,
          title: 'Customers'
        },
        {
          Icon: TrophyIcon,
          url: memberLevelGrid,
          title: 'Member Levels'
        }
      ]}
    />
  );
}

CustomerMenuGroup.propTypes = {
  customerGrid: PropTypes.string.isRequired,
  memberLevelGrid: PropTypes.string.isRequired
};

export const layout = {
  areaId: 'adminMenu',
  sortOrder: 40
};

export const query = `
  query Query {
    customerGrid: url(routeId:"customerGrid")
    memberLevelGrid: url(routeId:"memberLevelGrid")
  }
`;
