import { createTheme } from "@mui/material/styles";
import { alpha } from '@mui/material/styles';

const typography = {
  fontFamily: "'Inter', sans-serif",
  h1: { fontWeight: 700, fontSize: '2rem', lineHeight: 1.2, letterSpacing: '-0.02em' },
  h2: { fontWeight: 600, fontSize: '1.75rem', lineHeight: 1.3, letterSpacing: '-0.01em' },
  h3: { fontWeight: 600, fontSize: '1.5rem', lineHeight: 1.4, letterSpacing: '-0.01em' },
  h4: { fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.4 },
  h5: { fontWeight: 600, fontSize: '1rem', lineHeight: 1.5 },
  h6: { fontWeight: 600, fontSize: '0.875rem', lineHeight: 1.5 },
  body1: { fontWeight: 400, fontSize: '0.875rem', lineHeight: 1.6, color: '#374151' },
  body2: { fontWeight: 400, fontSize: '0.75rem', lineHeight: 1.5, color: '#5A6A85' },
  button: { fontWeight: 600, fontSize: '0.875rem', textTransform: 'none' },
  subtitle1: { fontSize: '1rem', fontWeight: 500, lineHeight: 1.75 },
  subtitle2: { fontSize: '0.875rem', fontWeight: 500, lineHeight: 1.57 },
  caption: { fontSize: '0.75rem', fontWeight: 400, lineHeight: 1.5 },
  overline: { fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' },
};

const baselightTheme = createTheme({
  direction: 'ltr',
  palette: {
    primary: {
      main: '#FACC15', // Vivid Yellow
      light: '#FEF9C3', // Light Yellow
      dark: '#CA8A04', // Dark Yellow
      contrastText: '#1F2937', // Dark text for contrast on yellow
      50: '#FEFCE8',
      100: '#FEF9C3',
      200: '#FEF08A',
      300: '#FDE047',
      400: '#FACC15',
      500: '#EAB308',
      600: '#CA8A04',
      700: '#A16207',
      800: '#854D0E',
      900: '#713F12',
    },
    secondary: {
      main: '#84CC16', // Green complement
      light: '#D9F99D',
      dark: '#4D7C0F',
      contrastText: '#ffffff',
      50: '#F7FEE7',
      100: '#ECFCCB',
      200: '#D9F99D',
      300: '#BEF264',
      400: '#A3E635',
      500: '#84CC16',
      600: '#65A30D',
      700: '#4D7C0F',
      800: '#3F6212',
      900: '#365314',
    },
    success: {
      main: '#84CC16',
      light: '#D9F99D',
      dark: '#4D7C0F',
      contrastText: '#ffffff',
    },
    info: {
      main: '#38BDF8',
      light: '#BAE6FD',
      dark: '#0369A1',
      contrastText: '#ffffff',
    },
    error: {
      main: '#EF4444',
      light: '#FECACA',
      dark: '#991B1B',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#F59E0B',
      light: '#FEF3C7',
      dark: '#92400E',
      contrastText: '#ffffff',
    },
    grey: {
      50: '#FAFAF9', // Off-white
      100: '#F5F5F4', // Slightly darker off-white
      200: '#E7E5E4',
      300: '#D6D3D1',
      400: '#A8A29E',
      500: '#78716C',
      600: '#57534E',
      700: '#44403C',
      800: '#292524',
      900: '#1C1917',
    },
    text: {
      primary: '#292524',
      secondary: '#57534E',
      disabled: '#A8A29E',
    },
    background: {
      default: '#FAFAF9', // Off-white background
      paper: '#FFFFFF',
    },
    action: {
      active: '#78716C',
      hover: '#F5F5F4',
      selected: '#E7E5E4',
      disabled: '#A8A29E',
      disabledBackground: 'rgba(168, 162, 158, 0.12)',
      focus: '#E7E5E4',
      hoverOpacity: 0.1,
      selectedOpacity: 0.08,
    },
    divider: '#E7E5E4',
  },
  typography,
  // shadows: [
  //   'none',
  //   '0px 1px 2px rgba(0, 0, 0, 0.05)',
  //   '0px 2px 4px rgba(0, 0, 0, 0.05)',
  //   '0px 4px 6px rgba(0, 0, 0, 0.1)',
  //   '0px 6px 8px rgba(0, 0, 0, 0.1)',
  //   '0px 8px 12px rgba(0, 0, 0, 0.1)',
  //   '0px 12px 16px rgba(0, 0, 0, 0.1)',
  //   '0px 16px 24px rgba(0, 0, 0, 0.1)',
  //   '0px 24px 32px rgba(0, 0, 0, 0.1)',
  // ],
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          boxSizing: 'border-box',
        },
        html: {
          height: '100%',
          width: '100%',
        },
        body: {
          height: '100%',
          margin: 0,
          padding: 0,
          backgroundColor: '#FAFAF9', // Off-white background
        },
        '#root': {
          height: '100%',
        },
        'input[type=number]::-webkit-outer-spin-button, input[type=number]::-webkit-inner-spin-button': {
          WebkitAppearance: 'none',
          margin: 0,
        },
        'input[type=number]': {
          MozAppearance: 'textfield',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: '8px 16px',
          boxShadow: 'none',
          textTransform: 'none',
          '&:hover': {
            boxShadow: '0px 3px 6px rgba(0, 0, 0, 0.1)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(145deg, #FACC15 0%, #EAB308 100%)',
          color: '#1F2937', // Dark text for contrast
          '&:hover': {
            background: 'linear-gradient(145deg, #FDE047 0%, #FACC15 100%)',
          },
        },
        outlined: {
          borderWidth: '1.5px',
          '&:hover': {
            borderWidth: '1.5px',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          // borderRadius: 12,
          // padding: '24px',
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.05)',
          backgroundColor: '#FFFFFF',
          '&:hover': {
            boxShadow: '0px 8px 12px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease-in-out',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: '#FFFFFF',
        },
        elevation1: {
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.05)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#FFFFFF',
            '& fieldset': {
              borderColor: '#E7E5E4',
            },
            '&:hover fieldset': {
              borderColor: '#A8A29E',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#FACC15',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          '&.MuiChip-filled': {
            background: alpha('#FACC15', 0.1),
            color: '#A16207',
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 8,
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.05)',
          backgroundColor: '#FFFFFF',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid #E7E5E4',
          padding: '16px',
        },
        head: {
          color: '#44403C',
          fontWeight: 600,
          backgroundColor: '#F5F5F4',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '12px 16px',
        },
        standardSuccess: {
          backgroundColor: '#D9F99D',
          color: '#4D7C0F',
        },
        standardError: {
          backgroundColor: '#FECACA',
          color: '#991B1B',
        },
        standardWarning: {
          backgroundColor: '#FEF3C7',
          color: '#92400E',
        },
        standardInfo: {
          backgroundColor: '#BAE6FD',
          color: '#0369A1',
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: {
          width: 42,
          height: 26,
          padding: 0,
          '& .MuiSwitch-switchBase': {
            padding: 0,
            margin: 2,
            transitionDuration: '300ms',
            '&.Mui-checked': {
              transform: 'translateX(16px)',
              color: '#1F2937',
              '& + .MuiSwitch-track': {
                backgroundColor: '#FACC15',
                opacity: 1,
                border: 0,
              },
            },
          },
          '& .MuiSwitch-thumb': {
            boxSizing: 'border-box',
            width: 22,
            height: 22,
          },
          '& .MuiSwitch-track': {
            borderRadius: 26 / 2,
            backgroundColor: '#E7E5E4',
            opacity: 1,
          },
        },
      },
    },
  },
});

export { baselightTheme };