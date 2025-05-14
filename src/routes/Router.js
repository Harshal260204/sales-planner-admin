import { Navigate } from 'react-router-dom';
import Login from 'src/views/authentication/auth/Login';
import DashboardReports from 'src/views/dashboard/Reports';
import CreditManagement from 'src/views/dashboard/CategoryMasters';
import User from 'src/views/dashboard/User/User';
import SsoLogin from 'src/views/sso-login/SsoLogin';
import BlankLayout from '../layouts/blank/BlankLayout';
import FullLayout from '../layouts/full/FullLayout';
import Register from '../views/authentication/Register';
import ForgetPassword from '../views/authentication/auth/ForgetPassword';
import OTP from '../views/authentication/auth/otp';
import CategoryMasters from 'src/views/dashboard/CategoryMasters';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/auth/login" />;
};

// Helper function for private routes
const privateRoute = (Component) => (
  <PrivateRoute>
    <Component />
  </PrivateRoute>
);

const Router = [
  {
    path: '/',
    element: <FullLayout />,
    children: [
      { path: '/', element: <Navigate to="/dashboard" /> },
      {
        path: '/dashboard',
        element: privateRoute(DashboardReports),
      },
      { path: '/admin/users', element: privateRoute(User) },
      
      { path: '/admin/category-masters', element: privateRoute(CategoryMasters) },
      { path: '*', element: <Navigate to="/" /> },
    ],
  },
  {
    path: '/auth',
    element: <BlankLayout />,
    children: [
      { path: '/auth/register', element: <Register /> },
      { path: '/auth/verify-admin', element: <OTP /> },
      { path: '/auth/forget-password', element: <ForgetPassword /> },
      {
        path: '/auth/login',
        element: localStorage.getItem('token') ? <Navigate to="/dashboard" /> : <Login />,
      },
      { path: '*', element: <Navigate to="/" /> },
    ],
  },
  { path: '/sso-login', element: <SsoLogin /> },
  { path: '*', element: <Navigate to="/" /> },
];

export default Router;
