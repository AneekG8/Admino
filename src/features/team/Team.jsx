import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { mockDataTeam } from '../../data/mockData';
import AccessCell from './components/AccessCell/AccessCell';
import { useTheme } from '@mui/material/styles';

const Team = () => {
  const theme = useTheme();
  const columns = [
    {
      field: 'id',
      headerName: 'ID',
    },
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      cellClassName: 'name-column--cell',
    },
    {
      field: 'email',
      headerName: 'Email',
      flex: 1,
    },
    {
      field: 'age',
      headerName: 'Age',
    },
    {
      field: 'phone',
      headerName: 'Phone Number',
      flex: 1,
    },
    {
      field: 'access',
      headerName: 'Access Level',
      width: 150,
      renderCell: ({ value }) => {
        return <AccessCell value={value} />;
      },
      cellClassName: 'access-cell',
    },
  ];
  return (
    <Box
      height="70vh"
      sx={{
        '& .MuiDataGrid-cell.access-cell': {
          lineHeight: 1,
          display: 'flex',
          alignItems: 'center',
        },
        '& .MuiDataGrid-root': {
          border: 'none',
        },
        '& .MuiDataGrid-columnHeaders .MuiDataGrid-columnHeader': {
          backgroundColor: theme.palette.blueAccent[700],
          borderBottom: 'none',
        },
        '& .MuiDataGrid-row .MuiDataGrid-cell': {
          borderTop: 'none',
        },
        '& .name-column--cell': {
          color: theme.palette.greenAccent[300],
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
      }}
    >
      <DataGrid rows={mockDataTeam} columns={columns} />
    </Box>
  );
};

export default Team;
