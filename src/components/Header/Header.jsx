import { Box, Typography } from '@mui/material';
import { useTheme } from '@emotion/react';

const Header = ({ title, subTitle,RightComponent, sx}) => {
  const theme = useTheme();
  return (
    <Box mb={2} sx={sx}>
      <Box>
        <Typography
          variant="h2"
          fontWeight="bold"
          color={theme.palette.grey[100]}
        >
          {title}
        </Typography>
        <Typography variant="h5" color={theme.palette.greenAccent[400]}>
          {subTitle}
        </Typography>
      </Box>
      <Box>
        {RightComponent && <RightComponent />}
      </Box>
    </Box>
  );
};

export default Header;
