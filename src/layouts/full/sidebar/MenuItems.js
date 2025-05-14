import { BedroomParent } from '@mui/icons-material';
import {
  IconBuilding,
  IconCreditCard,
  IconLayoutDashboard,
  IconLicense,
  IconUsers,
} from '@tabler/icons';

import { uniqueId } from 'lodash';

export const HotelNetworkNavLink = {
  id: uniqueId(),
  title: 'Go To Liberty Network Admin',
  // icon: IconLogout,
  href: process.env.REACT_APP_NEWORK_ADMIN_URL,
  selected: true,
  external: true,
};

export const MenuItems = [
  {
    navlabel: true,
    subheader: 'Home',
  },

  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconLayoutDashboard,
    href: '/dashboard',
  },
  {
    navlabel: true,
    subheader: 'Masters',
  },

  /* {
    id: uniqueId(),
    title: 'Roles & Permissions',
    icon: IconCopy,
    href: '/admin/roles-permissions',
  }, */
 
  {
    id: uniqueId(),
    title: 'Category Masters',
    icon: IconCreditCard,
    href: '/admin/category-masters',
  },
  // {
  //   id: uniqueId(),
  //   title: 'Credit Usage History',
  //   icon: IconCoin,
  //   href: '/admin/credit-usage-history',
  // },
 
  // {
  //   navlabel: true,
  //   subheader: 'Property Management',
  // },
 
];
