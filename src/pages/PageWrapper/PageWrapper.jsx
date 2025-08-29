import { Box } from '@mui/material';
import Header from '../../components/Header/Header';
import Topbar from '../../components/Topbar/Topbar';

// eslint-disable-next-line no-unused-vars
const PageWrapper = ({ title, subTitle, Component, headerProps }) => {
  return (
    <>
      <Topbar />
      <Box
        m={3}
        flex={1}
        sx={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
      >
        <Header title={title} subTitle={subTitle} {...headerProps} />
        <main style={{ overflow: 'auto', flex: 1 }}>
          <Component />
        </main>
      </Box>
    </>
  );
};

export default PageWrapper;
