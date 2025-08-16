import { Box } from '@mui/material';
import { AccessEnum } from './utils/AccessEnum';
import { useTheme } from '@mui/material/styles';

const AccessCell = ({ value }) => {
  const theme = useTheme();
  const { Icon, label } = AccessEnum[value];
  return (
    <Box
      p="8px 0"
      display="flex"
      justifyContent="center"
      alignItems="center"
      gap={1}
      sx={{
        backgroundColor:
          theme.palette[AccessEnum[value].backgroundColor.color][
            AccessEnum[value].backgroundColor.value
          ],
        borderRadius: '4px',
      }}
      flex={1}
    >
      <Icon />
      {label}
    </Box>
  );
};

export default AccessCell;
