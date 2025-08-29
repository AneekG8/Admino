import { ColorModeContext, getTheme, useColorMode } from './theme/theme';
import { ThemeProvider } from '@emotion/react';
import CssBaseline from '@mui/material/CssBaseline';
import { Routes, Route, Navigate } from 'react-router-dom';
import Topbar from './components/Topbar/Topbar';
import Sidebar from './components/Sidebar/Sidebar';
import PageWrapper from './pages/PageWrapper/PageWrapper';
import { routes } from './pages/utils/routes';
import NotFound from './features/NotFound';

const App = () => {
  const { mode, toggleColorMode } = useColorMode();

  return (
    <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
      <ThemeProvider theme={getTheme(mode)}>
        <CssBaseline />
        <div className="app">
          <Sidebar />
          <div className="main">
            <Routes>
              <Route
                key={'dashboard'}
                path="/"
                element={<Navigate to="/dashboard" />}
              />
              {routes.map(({ link, ...props }) => (
                <Route
                  key={link}
                  path={link}
                  element={<PageWrapper {...props} />}
                />
              ))}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};

export default App;
