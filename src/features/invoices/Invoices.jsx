import { Typography } from '@mui/material';
import CustomDataGrid from '../../components/CustomDataGrid/CustomDataGrid';
import { mockDataInvoices } from '../../data/mockData';
import { useTheme } from '@mui/material/styles';

const Invoices = () => {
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
      field: 'cost',
      headerName: 'Cost',
      cellClassName: 'cost-column--cell',
      renderCell: ({ value }) => {
        return (
          <Typography>
            $ {value}
          </Typography>
        );
      },
    },
    {
      field: 'phone',
      headerName: 'Phone Number',
      flex: 1,
    },
    {
      field: 'date',
      headerName: 'Date',
      flex: 1,
    },
  ];
  return (
    <CustomDataGrid
      rows={mockDataInvoices}
      columns={columns}
      sx={{
        '& .name-column--cell': {
          color: theme.palette.greenAccent[300],
        },
        '& .cost-column--cell': {
          display: 'flex',
          alignItems: 'center',
          color: theme.palette.greenAccent[500],
        },
      }}
      checkboxSelection
    />
  );
};

export default Invoices;
