import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const CustomCircularProgress = ({ progress = 0.75, size = 40, sx }) => {
  const theme = useTheme();
  const angle = progress * 360;

  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(${theme.palette.primary[400]} 55%, transparent 56%),
            conic-gradient(transparent 0deg ${angle}deg, ${theme.palette.blueAccent[500]} ${angle}deg 360deg),
            ${theme.palette.greenAccent[500]}`,
        ...sx,
      }}
    ></Box>
  );
};

export default CustomCircularProgress;
