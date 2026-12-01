import React from 'react';

const layout = ({ modal, children }) => {
  return (
    <>
      <div>{children}</div>
      <div>{modal}</div>
    </>
  );
};

export default layout;
