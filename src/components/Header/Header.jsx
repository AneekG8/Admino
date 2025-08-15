import { Box, Typography } from '@mui/material';
import { useTheme } from '@emotion/react';

const Header = ({ title, subTitle }) => {
  const theme = useTheme();
  return (
    <Box mb={2}>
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
  );
};

export default Header;
