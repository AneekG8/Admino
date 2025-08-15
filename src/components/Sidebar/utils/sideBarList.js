import {
  dashboardRoute,
  dataRoutes,
  pagesRoutes,
  chartsRoutes,
} from '../../../pages/utils/routes';

export const sideBarList = [
  dashboardRoute,
  {
    isSubmenu: true,
    title: 'Data',
    menuItems: dataRoutes,
  },
  {
    isSubmenu: true,
    title: 'Pages',
    menuItems: pagesRoutes,
  },
  {
    isSubmenu: true,
    title: 'Charts',
    menuItems: chartsRoutes,
  },
];
