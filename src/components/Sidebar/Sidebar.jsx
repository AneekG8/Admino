import { Typography } from '@mui/material';
import {
  Menu,
  Sidebar as ProSidebar,
  MenuItem,
  sidebarClasses,
} from 'react-pro-sidebar';
import { useTheme } from '@emotion/react';
import MenuIcon from '@mui/icons-material/Menu';
import { IconButton } from '@mui/material';
import { Box } from '@mui/material';
import { useState } from 'react';
import { sideBarList } from './utils/sideBarList';
import { useLocation, useNavigate } from 'react-router-dom';
const NavItem = ({
  title,
  // eslint-disable-next-line no-unused-vars
  Icon,
  link,
  isSideBarCollapsed,
  isSubmenu,
  menuItems,
}) => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;

  return isSubmenu ? (
    <>
      <Typography
        mt={isSideBarCollapsed ? 0 : 2}
        pl={4}
        color={theme.palette.grey[300]}
        variant={'h5'}
        sx={{
          opacity: isSideBarCollapsed ? 0 : 1,
        }}
      >
        {title}
      </Typography>
      {menuItems.map((item) => (
        <MenuItem
          key={item.title}
          onClick={() => navigate(item.link)}
          icon={<item.Icon />}
          active={pathname === item.link}
          rootStyles={{
            ...(!isSideBarCollapsed && {
              paddingLeft: '10%',
            }),
            '& .ps-menu-button': {
              display: 'flex',
              alignItems: 'center',
            },
            '& .ps-menu-icon': {
              marginRight: 0,
            },
          }}
        >
          {!isSideBarCollapsed && (
            <Typography variant="h6">{item.title}</Typography>
          )}
        </MenuItem>
      ))}
    </>
  ) : (
    <MenuItem
      onClick={() => navigate(link)}
      icon={<Icon />}
      active={pathname === link}
      rootStyles={{
        ...(!isSideBarCollapsed && {
          paddingLeft: '10%',
        }),
        '& .ps-menu-button': {
          display: 'flex',
          alignItems: 'center',
        },
        '& .ps-menu-icon': {
          marginRight: 0,
        },
      }}
    >
      {!isSideBarCollapsed && <Typography variant="h6">{title}</Typography>}
    </MenuItem>
  );
};

const Sidebar = () => {
  const theme = useTheme();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <ProSidebar
      rootStyles={{
        [`.${sidebarClasses.container}`]: {
          backgroundColor: theme.palette.primary[400],
        },
      }}
      collapsed={isCollapsed}
    >
      <Menu
        menuItemStyles={{
          button: {
            height: 'auto',
            '&:hover': {
              color: '#868dfb',
              backgroundColor: 'transparent',
            },
            ['&.ps-active']: {
              color: '#6870fa',
            },
          },
        }}
      >
        {/* Header */}
        <MenuItem
          icon={isCollapsed ? <MenuIcon /> : undefined}
          onClick={() => isCollapsed && setIsCollapsed(!isCollapsed)}
          component="div"
        >
          {!isCollapsed && (
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              p={1}
            >
              <Typography variant="h3" color={theme.palette.grey[100]}>
                ADMINO
              </Typography>
              <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                <MenuIcon />
              </IconButton>
            </Box>
          )}
        </MenuItem>

        {/* USER */}
        {!isCollapsed && (
          <MenuItem component="div">
            <Box textAlign="center" p={1}>
              <img src="images/user.png" alt="user" width={100} height={100} />
            </Box>
            <Box textAlign="center" pb={1} mb={2}>
              <Typography variant="h4" color={theme.palette.grey[100]}>
                Aneek Ghosh
              </Typography>
              <Typography variant="h6" color={theme.palette.greenAccent[500]}>
                Products Admin
              </Typography>
            </Box>
          </MenuItem>
        )}

        {/* Nav Items */}
        {sideBarList.map((item) => (
          <NavItem
            key={item.title}
            {...item}
            isSideBarCollapsed={isCollapsed}
          />
        ))}
      </Menu>
    </ProSidebar>
  );
};

export default Sidebar;
