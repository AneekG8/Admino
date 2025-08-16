import { Box, useTheme } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

const CustomDataGrid = ({ sx, rows, columns, ...dataGridProps }) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        height: '70vh',
        '& .MuiDataGrid-root': {
          border: 'none',
        },
        '& .MuiDataGrid-filler': {
          borderBottom: 'none !important',
        },
        '& .MuiDataGrid-columnHeaders .MuiDataGrid-columnHeader': {
          backgroundColor: theme.palette.blueAccent[700],
          borderBottom: 'none !important',
        },
        '& .MuiDataGrid-row .MuiDataGrid-cell': {
          borderTop: 'none',
        },

        '& .MuiDataGrid-virtualScroller': {
          backgroundColor: theme.palette.primary[400],
        },
        '& .MuiDataGrid-footerContainer': {
          borderTop: 'none',
          backgroundColor: theme.palette.blueAccent[700],
        },
        '& .MuiCheckbox-root': {
          color: `${theme.palette.greenAccent[200]} !important`,
        },
        ...sx,
      }}
    >
      <DataGrid rows={rows} columns={columns} {...dataGridProps} />
    </Box>
  );
};

export default CustomDataGrid;
