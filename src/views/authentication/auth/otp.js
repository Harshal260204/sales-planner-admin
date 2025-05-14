import React, { useState, useRef } from 'react';
import { Box, Typography, Button, Stack, Alert, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import toastr from 'toastr';
import { verifyOtpAPI } from '../AuthAPI';

const OtpInput = ({ otp, setOtp }) => {
  const inputRefs = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^[0-9]$/.test(value)) {
      const updatedOtp = [...otp];
      updatedOtp[index] = value;
      setOtp(updatedOtp);
      if (index < otp.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      const updatedOtp = [...otp];
      updatedOtp[index] = '';
      setOtp(updatedOtp);
      if (index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }
  };

  return (
    <Box display="flex" justifyContent="center" gap="20px">
      {otp.map((value, index) => (
        <input
          key={index}
          type="text"
          value={value}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          ref={(el) => (inputRefs.current[index] = el)}
          maxLength="1"
          style={{
            width: '3rem',
            height: '3rem',
            textAlign: 'center',
            fontSize: '1.5rem',
            border: '1px solid #ccc',
            borderRadius: '4px',
          }}
        />
      ))}
    </Box>
  );
};

const OTP = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(new Array(4).fill(''));
  const [error, setError] = useState(false);

  const isValidOtp = () => otp.join('').length === 4;

  const handleSubmit = async () => {
    if (!isValidOtp()) {
      setError(true);
      return;
    }

    setError(false);

    const localEmail = localStorage.getItem('email') || null;
    const response = await verifyOtpAPI({ email: localEmail, login_otp: otp.join('') });

    if (response.success) {
      toastr.success(response.message);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/dashboard', { replace: true });
    } else {
      toastr.error(response.message);
      setOtp(new Array(4).fill(''));
      setError(true);
    }
  };

  return (
    <Container maxWidth="xs">
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
        textAlign="center"
      >
        <Typography variant="h4" gutterBottom>
          Enter OTP
        </Typography>
        <Typography variant="body1" gutterBottom>
          Please enter the 4-digit OTP sent to your email.
        </Typography>
        <OtpInput otp={otp} setOtp={setOtp} />
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            Please enter a valid 4-digit OTP.
          </Alert>
        )}
        <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Submit
          </Button>
        </Stack>
      </Box>
    </Container>
  );
};

export default OTP;
