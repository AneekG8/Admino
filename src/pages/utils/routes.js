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

// Page Components
import Dashboard from '../../features/dashboard/Dashboard';
import Team from '../../features/team/Team';
import Contacts from '../../features/contacts/Contacts';
import Invoices from '../../features/invoices/Invoices';
import Form from '../../features/form/Form';
import Calendar from '../../features/calendar/Calendar';
import FAQ from '../../features/faq/FAQ';
import Bar from '../../features/bar/Bar';
import Pie from '../../features/pie/Pie';
import Line from '../../features/line/Line';
import Geography from '../../features/geography/Geography';
import HeaderRightComponent from '../../features/dashboard/components/HeaderRightComponent';

export const dashboardRoute = {
  link: '/dashboard',
  title: 'Dashboard',
  subTitle: 'Welcome to your dashboard',
  Icon: HomeOutlinedIcon,
  Component: Dashboard,
  headerProps: {
    RightComponent: HeaderRightComponent,
    sx: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
  },
};

export const dataRoutes = [
  {
    link: '/team',
    title: 'Manage Team',
    subTitle: 'Managing the Team Members',
    Icon: PeopleOutlinedIcon,
    Component: Team,
  },
  {
    link: '/contacts',
    title: 'Contacts Information',
    subTitle: 'List of Contacts for Future Reference',
    Icon: ContactPhoneOutlinedIcon,
    Component: Contacts,
  },
  {
    link: '/invoices',
    title: 'Invoices Balances',
    subTitle: 'List of Invoice Balances',
    Icon: ReceiptOutlinedIcon,
    Component: Invoices,
  },
];
export const pagesRoutes = [
  {
    link: '/form',
    title: 'Profile Form',
    subTitle: 'Create a New User Profile',
    Icon: PersonOutlinedIcon,
    Component: Form,
  },
  {
    link: '/calendar',
    title: 'Calendar',
    subTitle: 'Full Calendar Interactive Page',
    Icon: CalendarTodayOutlinedIcon,
    Component: Calendar,
  },
  {
    link: '/faq',
    title: 'FAQ',
    subTitle: 'Frequently Asked Questions Page',
    Icon: HelpOutlineOutlinedIcon,
    Component: FAQ,
  },
];
export const chartsRoutes = [
  {
    link: '/bar',
    title: 'Bar Chart',
    subTitle: 'Simple Bar Chart',
    Icon: BarChartOutlinedIcon,
    Component: Bar,
  },
  {
    link: '/pie',
    title: 'Pie Chart',
    subTitle: 'Simple Pie Chart',
    Icon: PieChartOutlineOutlinedIcon,
    Component: Pie,
  },
  {
    link: '/line',
    title: 'Line Chart',
    subTitle: 'Simple Line Chart',
    Icon: TimelineOutlinedIcon,
    Component: Line,
  },
  {
    link: '/geography',
    title: 'Geography Chart',
    subTitle: 'Simple Geography Chart',
    Icon: MapOutlinedIcon,
    Component: Geography,
  },
];

export const routes = [
  {
    link: '/',
    title: 'Dashboard',
    subTitle: 'Welcome to your dashboard',
    Icon: HomeOutlinedIcon,
    Component: Dashboard,
  },
  dashboardRoute,
  ...dataRoutes,
  ...pagesRoutes,
  ...chartsRoutes,
];
