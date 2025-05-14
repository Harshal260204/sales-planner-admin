import React from 'react';
import ProductPerformance from '../User/comp/ProductPerformance';

const Itinerary = () => {
  const data = [
    {
      id: '1',
      name: 'admin',
    },
    {
      id: '2',
      name: 'user',
    },
    {
      id: '3',
      name: 'liberty manager',
    },
    {
      id: '4',
      name: 'ceo',
    },
  ];

  return <ProductPerformance products={data} allHeaders={['Id', 'Name']} type={'itinerary'} />;
};

export default Itinerary;
