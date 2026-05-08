"use client"

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {Navbar} from "../component/Navbar"
import Ul from "../component/Ul";
import { Provider } from "react-redux";
import store from "./store/Store";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased `}
      >
    <Provider store={store}>
          
        
 <Navbar />

 
 
 <div className="  grid grid-cols-12">
<div className="  md:col-span-2">

<Ul/>
</div>
<div className="   md:col-span-10">
        {children}
</div>
        </div>

</Provider> 

      </body>
    </html>
  );
}
