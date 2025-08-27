import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Real Estate CRM Comparator</title>
        <meta name="description" content="Compare top real estate CRMs with ease." />
      </head>
      <body className="bg-gray-50 font-sans">
        <main>{children}</main>
      </body>
    </html>
  );
};

export default Layout;