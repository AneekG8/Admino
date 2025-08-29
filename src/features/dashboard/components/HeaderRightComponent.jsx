import { useTheme } from '@emotion/react';
import { DownloadOutlined } from '@mui/icons-material';
import { Button, Typography } from '@mui/material';
import React from 'react';

const HeaderRightComponent = () => {
  const theme = useTheme();
  return (
    <Button
      sx={{
        backgroundColor: theme.palette.blueAccent[600],
        color: theme.palette.grey[100],
        fontSize: '14px',
        fontWeight: 'bold',
        padding: '8px 16px',
        '&:hover': {
          backgroundColor: theme.palette.blueAccent[700],
        },
      }}
    >
      <DownloadOutlined />
      <Typography>Download Reports</Typography>
    </Button>
  );
};

export default HeaderRightComponent;
