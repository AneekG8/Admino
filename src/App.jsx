import { ColorModeContext } from './theme/theme';
import { ThemeProvider } from '@emotion/react';
import { getTheme } from './theme/theme';
import { useColorMode } from './theme/theme';
import CssBaseline from '@mui/material/CssBaseline';
import Topbar from './components/Topbar/Topbar';
import Sidebar from './components/Sidebar/Sidebar';

const App = () => {
  const { mode, toggleColorMode } = useColorMode();

  return (
    <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
      <ThemeProvider theme={getTheme(mode)}>
        <CssBaseline />
        <div className="app">
          <Sidebar />
          <div className="main">
            <Topbar />
          </div>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};

export default App;
