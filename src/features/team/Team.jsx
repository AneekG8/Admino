import { mockDataTeam } from '../../data/mockData';
import AccessCell from './components/AccessCell/AccessCell';
import { useTheme } from '@mui/material/styles';
import CustomDataGrid from '../../components/CustomDataGrid/CustomDataGrid';
import { GridToolbar } from '@mui/x-data-grid/internals';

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
    <CustomDataGrid
      sx={{
        '& .MuiDataGrid-cell.access-cell': {
          lineHeight: 1,
          display: 'flex',
          alignItems: 'center',
        },
        '& .name-column--cell': {
          color: theme.palette.greenAccent[300],
        },
      }}
      rows={mockDataTeam}
      columns={columns}
    />
  );
};

export default Team;
