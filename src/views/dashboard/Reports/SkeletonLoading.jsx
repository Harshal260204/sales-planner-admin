import { Skeleton, TableCell, TableRow } from '@mui/material';
import React from 'react';

const SkeletonLoading = ({ rows = 5, cols = 3 }) => {
  return Array.from({ length: rows }).map((_, index) => (
    <TableRow>
      {Array.from({ length: cols }).map((_, index) => (
        <TableCell>
          <Skeleton variant="text" width="100%" />
        </TableCell>
      ))}
    </TableRow>
  ));
};

export default SkeletonLoading;
