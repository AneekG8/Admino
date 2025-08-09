import { ColorModeContext } from './theme/theme';
import { ThemeProvider } from '@emotion/react';
import { getTheme } from './theme/theme';
import { useColorMode } from './theme/theme';

const App = () => {
  const { mode, toggleColorMode } = useColorMode();

  return (
    <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
      <ThemeProvider theme={getTheme(mode)}>
        <div className="app"></div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};

export default App;
