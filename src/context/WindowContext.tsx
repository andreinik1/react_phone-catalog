import React, { createContext, useContext, useEffect, useState } from 'react';

type WindowContextType = {
  isSmallScreen: boolean;
};

const WindowContext = createContext<WindowContextType>({
  isSmallScreen: false,
});

// eslint-disable-next-line
export const WindowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSmallScreen, setIsSmallScreen] = useState(() => {
    return window.innerWidth >= 320 && window.innerWidth <= 639;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth >= 320 && window.innerWidth <= 639);
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  //eslint-disable-next-line
  return <WindowContext.Provider value={{ isSmallScreen }}>{children}</WindowContext.Provider>;
};

export const useWindow = () => useContext(WindowContext);
