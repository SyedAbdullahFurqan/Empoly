
import Link from 'next/link'
import React from 'react'

export const Navbar = () => {


 
  return (
    <div className='bg-white shadow-md text-black'>
        <nav className='w-full  flex justify-between px-6 items-center h-16'>
            <div>
<Link href="/">Home</Link>
</div>
<div className=''>
    <h1>search</h1>
</div>
<div>
    <h1>dark mode</h1>
</div>
        </nav>
    </div>
  )
}


