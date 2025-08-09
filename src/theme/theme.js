import { createTheme } from '@mui/material/styles';
import { lightThemePalette, darkThemePalette } from './palette';
import { typography } from './typography';
import { createContext, useContext, useState } from 'react';

// mui theme settings
export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === 'light' ? lightThemePalette : darkThemePalette),
    },
    typography,
  });

export const ColorModeContext = createContext('light');

export const useColorModeContext = () => {
  const context = useContext(ColorModeContext);
  if (!context) {
    throw new Error(
      'useColorModeContext must be used within a ColorModeContext.Provider'
    );
  }
  return context;
};

export const useColorMode = () => {
  const [mode, setMode] = useState('light');

  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  return { mode, toggleColorMode };
};
