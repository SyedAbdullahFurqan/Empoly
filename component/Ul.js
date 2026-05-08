import Link from 'next/link'
import React from 'react'

const Ul = () => {
  return (
    <div>
      <div className=' uppercase h-screen w-full p-5'>
<ul className='flex flex-col  gap-6 '>
<Link  className='hover:bg-cyan-300 p-3 rounded-2xl' href="/dashboard">Dashboard</Link>
<Link className='hover:bg-cyan-300 p-3 rounded-2xl' href="/employes">employes</Link>
<Link className='hover:bg-cyan-300 p-3 rounded-2xl' href="/Attendence">attendecne</Link>
<Link className='hover:bg-cyan-300 p-3 rounded-2xl' href="/salary">salary</Link>
<Link className='hover:bg-cyan-300 p-3 rounded-2xl' href="/">project</Link>
<Link className='hover:bg-cyan-300 p-3 rounded-2xl' href="/leave">leave</Link>
</ul>
</div>
    </div>
  )
}

export default Ul
