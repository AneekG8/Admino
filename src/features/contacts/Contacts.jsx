import { GridToolbar } from '@mui/x-data-grid/internals';
import CustomDataGrid from '../../components/CustomDataGrid/CustomDataGrid';
import { mockDataContacts } from '../../data/mockData';
import { useTheme } from '@mui/material/styles';

const Contacts = () => {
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
      field: 'address',
      headerName: 'Address',
      flex: 1,
    },
    {
      field: 'city',
      headerName: 'City',
      flex: 1,
    },
    {
      field: 'zipCode',
      headerName: 'Zip Code',
    },
    {
      field: 'registrarId',
      headerName: 'Registrar ID',
    },
  ];
  return (
    <CustomDataGrid
      rows={mockDataContacts}
      columns={columns}
      slots={{ toolbar: GridToolbar }}
      showToolbar
      sx={{
        '& .name-column--cell': {
          color: theme.palette.greenAccent[300],
        },
      }}
    />
  );
};

export default Contacts;
