import {
  AdminPanelSettingsOutlined,
  SecurityOutlined,
  LockOpenOutlined,
} from '@mui/icons-material';

export const AccessEnum = {
  admin: {
    label: 'Admin',
    Icon: AdminPanelSettingsOutlined,
    backgroundColor: {
      color: 'greenAccent',
      value: 600,
    },
  },
  manager: {
    label: 'Manager',
    Icon: SecurityOutlined,
    backgroundColor: {
      color: 'greenAccent',
      value: 700,
    },
  },
  user: {
    label: 'User',
    Icon: LockOpenOutlined,
    backgroundColor: {
      color: 'greenAccent',
      value: 700,
    },
  },
};
