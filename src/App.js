import { CssBaseline, ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
import { useRoutes } from 'react-router-dom';
import 'toastr/build/toastr.min.css';
import store from './redux/store';
import Router from './routes/Router';
import { baselightTheme, } from "./theme/DefaultColors";
import { ToastContainer } from "react-toastify";

function App() {
  const routing = useRoutes(Router);
  const theme = baselightTheme;
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {routing}
        <ToastContainer/>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
