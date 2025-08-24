import GeographyChart from "../../components/GeographyChart/GeographyChart";
import { Box } from "@mui/material";

const Geography = () => {
  return (
    <Box height="100%" overflow={"hidden"} border={`1px solid #ffffff`}>
      <GeographyChart />
    </Box>
  );
};

export default Geography;
