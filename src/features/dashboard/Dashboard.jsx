import { Box, IconButton, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  DownloadOutlined,
  EmailOutlined,
  PersonAdd,
  PointOfSale,
  TrafficOutlined,
} from '@mui/icons-material';
import StatBox from '../../components/StatBox/StatBox';
import LineChart from '../../components/LineChart/LineChart';
import { mockTransactions } from '../../data/mockData';

const Dashboard = () => {
  const theme = useTheme();
  return (
    <Box
      display="grid"
      gridTemplateColumns="repeat(12, 1fr)"
      gridAutoRows="150px"
      gap={2}
    >
      {/* Row 1 */}
      <Box
        gridColumn="span 3"
        backgroundColor={theme.palette.primary[400]}
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={2}
        borderRadius="4px"
      >
        <StatBox
          title="12,361"
          subtitle="Emails Sent"
          progress="0.75"
          increase="+14%"
          icon={
            <EmailOutlined
              sx={{ color: theme.palette.greenAccent[600], fontSize: '26px' }}
            />
          }
        />
      </Box>
      <Box
        gridColumn="span 3"
        backgroundColor={theme.palette.primary[400]}
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={2}
        borderRadius="4px"
      >
        <StatBox
          title="431,225"
          subtitle="Sales Obtained"
          progress="0.50"
          increase="+21%"
          icon={
            <PointOfSale
              sx={{ color: theme.palette.greenAccent[600], fontSize: '26px' }}
            />
          }
        />
      </Box>
      <Box
        gridColumn="span 3"
        backgroundColor={theme.palette.primary[400]}
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={2}
        borderRadius="4px"
      >
        <StatBox
          title="32,441"
          subtitle="New Clients"
          progress="0.30"
          increase="+5%"
          icon={
            <PersonAdd
              sx={{ color: theme.palette.greenAccent[600], fontSize: '26px' }}
            />
          }
        />
      </Box>
      <Box
        gridColumn="span 3"
        backgroundColor={theme.palette.primary[400]}
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={2}
        borderRadius="4px"
      >
        <StatBox
          title="1,325,134"
          subtitle="Traffic Received"
          progress="0.80"
          increase="+43%"
          icon={
            <TrafficOutlined
              sx={{ color: theme.palette.greenAccent[600], fontSize: '26px' }}
            />
          }
        />
      </Box>
      {/* Row 2 */}
      <Box
        gridColumn="span 8"
        gridRow="span 2"
        backgroundColor={theme.palette.primary[400]}
        p={2}
        // display="flex"
        // alignItems="center"
        // justifyContent="center"
      >
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography
              variant="h5"
              fontWeight={600}
              color={theme.palette.grey[100]}
            >
              Revenue Generated
            </Typography>
            <Typography
              variant="h3"
              fontWeight={500}
              color={theme.palette.greenAccent[500]}
            >
              $59,342,32
            </Typography>
          </Box>
          <Box>
            <IconButton>
              <DownloadOutlined
                sx={{
                  color: theme.palette.greenAccent[500],
                  fontSize: '26px',
                }}
              />
            </IconButton>
          </Box>
        </Box>
        <Box height="250px">
          <LineChart isDashboard={true} />
        </Box>
      </Box>
      {/* Transactions */}
      <Box
        gridColumn="span 4"
        gridRow="span 2"
        backgroundColor={theme.palette.primary[400]}
        overflow={'auto'}
      >
        <Typography
          variant="h5"
          fontWeight={600}
          color={theme.palette.grey[100]}
          p={2}
          pb={1}
        >
          Recent Transactions
        </Typography>
        {mockTransactions.map((transaction, i) => (
          <Box
            key={transaction.txId}
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mt={2}
            paddingInline={2}
            pb={1}
            {...(i < mockTransactions.length - 1 && {
              borderBottom: `4px solid ${theme.palette.primary[500]}`,
            })}
          >
            <Box>
              <Typography
                variant="h5"
                fontWeight={600}
                color={theme.palette.greenAccent[500]}
              >
                {transaction.txId}
              </Typography>
              <Typography color={theme.palette.grey[100]}>
                {transaction.user}
              </Typography>
            </Box>
            <Typography color={theme.palette.grey[100]}>
              {transaction.date}
            </Typography>
            <Box
              bgcolor={theme.palette.greenAccent[500]}
              p={1}
              borderRadius="4px"
            >
              {transaction.cost}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Dashboard;
