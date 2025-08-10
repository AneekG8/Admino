import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import ContactPhoneOutlinedIcon from '@mui/icons-material/ContactPhoneOutlined';
import ReceiptOutlinedIcon from '@mui/icons-material/ReceiptOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import PieChartOutlineOutlinedIcon from '@mui/icons-material/PieChartOutlineOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';

export const sideBarList = [
  {
    title: 'Dashboard',
    Icon: HomeOutlinedIcon,
    link: '/dashboard',
  },
  {
    isSubmenu: true,
    title: 'Data',
    menuItems: [
      {
        title: 'Manage Team',
        Icon: PeopleOutlinedIcon,
        link: '/team',
      },
      {
        title: 'Contacts Information',
        Icon: ContactPhoneOutlinedIcon,
        link: '/contacts',
      },
      {
        title: 'Invoices Balances',
        Icon: ReceiptOutlinedIcon,
        link: '/invoices',
      },
    ],
  },
  {
    isSubmenu: true,
    title: 'Pages',
    menuItems: [
      {
        title: 'Profile Form',
        Icon: PersonOutlinedIcon,
        link: '/form',
      },
      {
        title: 'Calendar',
        Icon: CalendarTodayOutlinedIcon,
        link: '/calendar',
      },
      {
        title: 'FAQ Page',
        Icon: HelpOutlineOutlinedIcon,
        link: '/faq',
      },
    ],
  },
  {
    isSubmenu: true,
    title: 'Charts',
    menuItems: [
      {
        title: 'Bar Chart',
        Icon: BarChartOutlinedIcon,
        link: '/bar',
      },
      {
        title: 'Pie Chart',
        Icon: PieChartOutlineOutlinedIcon,
        link: '/pie',
      },
      {
        title: 'Line Chart',
        Icon: TimelineOutlinedIcon,
        link: '/line',
      },
      {
        title: 'Geography Chart',
        Icon: MapOutlinedIcon,
        link: '/geography',
      },
    ],
  },
];
