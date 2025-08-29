import { Box } from '@mui/material';
import { Typography } from '@mui/material';

const NotFound = () => {
  return (
    <Box
      height={'100%'}
      display={'flex'}
      justifyContent={'center'}
      alignItems={'center'}
      flexDirection={'column'}
    >
      <Typography letterSpacing={12} fontSize={100} fontWeight={800}>
        404
      </Typography>
      <Typography letterSpacing={4} fontSize={35} mt={-2} variant="h2">
        Page not found
      </Typography>
    </Box>
  );
};

export default NotFound;
