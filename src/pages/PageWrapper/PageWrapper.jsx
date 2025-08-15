import { Box } from '@mui/material';
import Header from '../../components/Header/Header';

const PageWrapper = ({ title, subTitle, Component }) => {
  return (
    <Box m={3}>
      <Header title={title} subTitle={subTitle} />
      {Component}
    </Box>
  );
};

export default PageWrapper;
