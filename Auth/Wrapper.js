import React from 'react'
import { SessionProvider } from 'next-auth/react';
export const Wrapper = ({children}) => {
    
  return <SessionProvider>{children}</SessionProvider>
}


