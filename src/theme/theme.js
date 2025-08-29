import { createTheme } from '@mui/material/styles';
import { lightThemeColors, darkThemeColors } from './palette';
import { typography } from './typography';
import { createContext, useContext, useState } from 'react';

// mui theme settings
export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === 'light' ? lightThemeColors : darkThemeColors),
    },
    typography,
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textDecoration: 'none',
            borderRadius: '4px',
          },
        },
      },
    },
  });

export const ColorModeContext = createContext();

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
  const [mode, setMode] = useState(localStorage.getItem('theme') || 'dark');

  const toggleColorMode = () => {
    setMode((prevMode) => {
      const newMode = prevMode === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newMode);
      return newMode;
    });
  };

  return { mode, toggleColorMode };
};
