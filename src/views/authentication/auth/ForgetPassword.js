import { Box, Button, Stack, Typography } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toastr from 'toastr';
import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
import { forgotPasswordAPI } from '../AuthAPI';

const validationSchema = Yup.object({
  email: Yup.string()
            .email("Invalid email address")
            .matches(
              /^[a-zA-Z0-9]+([._-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              "Invalid email address: no special characters or consecutive periods allowed"
            )
            .required("Email is required"),
});

const ForgetPassword = () => {
  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      await handelSubmit(values);
      setSubmitting(false);
    },
  });

  const handelSubmit = async (values) => {
    const response = await forgotPasswordAPI(values);
    if (response.success) {
      formik.resetForm();
      toastr.success(response.message);
    } else {
      toastr.error(response.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 style={{ textAlign: 'center' }}>Forgot Password</h1>
      <form onSubmit={formik.handleSubmit} className={'w-[80%] md:w-80'}>
        <Stack>
          <Box>
            <Typography
              variant="subtitle1"
              fontWeight={600}
              component="label"
              htmlFor="email"
              mb="5px"
            >
              Email
            </Typography>
            <CustomTextField
              id="email"
              name="email"
              type="email"
              variant="outlined"
              fullWidth
              placeholder="Enter Email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />
          </Box>
        </Stack>
        <Box mt={4}>
          <Button
            color="primary"
            variant="contained"
            size="large"
            fullWidth
            type="submit"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? (
              <CircularProgress size={24} style={{ color: '#fff' }} />
            ) : (
              'RECOVER'
            )}
          </Button>
          <Box mt={2} textAlign={'center'} fontWeight={600} fontSize={14}>
            <Link to="/auth/login">Back to Login</Link>
          </Box>
        </Box>
      </form>
    </div>
  );
};

export default ForgetPassword;
