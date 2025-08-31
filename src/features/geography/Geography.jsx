import GeographyChart from '../../components/GeographyChart/GeographyChart';
import { Box, useTheme } from '@mui/material';

const Geography = () => {
  const theme = useTheme();
  return (
    <Box
      height="100%"
      overflow={'hidden'}
      border={`1px solid ${theme.palette.grey[100]}`}
    >
      <GeographyChart />
    </Box>
  );
};

export default Geography;
