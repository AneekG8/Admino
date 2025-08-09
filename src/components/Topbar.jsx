import { Box, IconButton, InputBase } from "@mui/material";
import { useTheme } from "@emotion/react";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useColorModeContext } from "../theme/theme";

const Topbar = () => {
    const theme = useTheme();
    const {mode, toggleColorMode} = useColorModeContext();

    return (
        <Box display="flex" justifyContent="space-between" alignItems="center" p={2}>
            {/* Search Bar */}
            <Box display="flex" borderRadius={'4px'} backgroundColor={theme.palette.primary[400]} p={0.5}>
                <InputBase sx={{ml: 2,flex: 1}} placeholder="Search"/>
                <IconButton type="button" sx={{p: 1}}>
                    <SearchIcon/>
                </IconButton>
            </Box>

            {/* Icons Panel*/}
            <Box display="flex">
                <IconButton onClick={toggleColorMode} type="button">
                    {
                        mode === 'light' ? (
                            <DarkModeIcon/>
                        ) : (
                            <LightModeIcon/>
                        )
                    }
                </IconButton>
                <IconButton type="button">
                    <NotificationsOutlinedIcon/>
                </IconButton>
                <IconButton type="button">
                    <SettingsOutlinedIcon/>
                </IconButton>
                <IconButton type="button">
                    <PersonOutlineIcon/>
                </IconButton>
            </Box>
        </Box>
    );
};

export default Topbar;