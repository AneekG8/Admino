import { Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { EmailOutlined, PersonAdd, PointOfSale, TrafficOutlined } from "@mui/icons-material";
import StatBox from "../../components/StatBox/StatBox";

const Dashboard = () => {
  const theme = useTheme();
  return (
    <Box display="grid" gridTemplateColumns="repeat(12, 1fr)" gridAutoRows="auto 150px" gap={2}>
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
              sx={{ color: theme.palette.greenAccent[600], fontSize: "26px" }}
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
              sx={{ color: theme.palette.greenAccent[600], fontSize: "26px" }}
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
              sx={{ color: theme.palette.greenAccent[600], fontSize: "26px" }}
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
              sx={{ color: theme.palette.greenAccent[600], fontSize: "26px" }}
            />
          }
        />
      </Box>
    </Box>
  );
};

export default Dashboard;
