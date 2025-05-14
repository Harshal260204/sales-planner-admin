import * as React from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { styled } from '@mui/material/styles';

const SquareToggleButton = styled(ToggleButton)(({ theme }) => ({
  padding: '5px 8px !important',
  border: 'none',
  color: '#FFFFFF',
  borderRadius: '4px',
  width: '70px',
  '&.Mui-selected': {
    backgroundColor: '#FFFFFF',
    color: '#5D87FF',
    '&:hover': {
      backgroundColor: '#FFFFFF',
      color: '#5D87FF',
    },
  },
}));

export default function SquareSwitch({ handleChange , value }) {
  return (
    <ToggleButtonGroup
      value={value}
      exclusive
      onChange={handleChange}
      aria-label="file type"
      sx={{ backgroundColor: '#5D87FF', padding: '3px' }}
    >
      <SquareToggleButton size="small" value="excel" aria-label="excel">
        Excel
      </SquareToggleButton>
      <SquareToggleButton size="small" value="pdf" aria-label="pdf">
        PDF
      </SquareToggleButton>
    </ToggleButtonGroup>
  );
}
