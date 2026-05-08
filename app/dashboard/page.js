

import All from '../../component/All'
import { Pops } from '../../component/Pops'
import React from 'react'

const page = () => {




  return (
    <div>
      <h1>dashbaord</h1>
<All/>

<div className="col-span-2 flex flex-col">
  <label className="mb-2 text-sm font-medium text-gray-700">
    Profile Picture
  </label>

  <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-gray-50 transition">
    
    {/* Preview */}

      <img
        
        alt="preview"
        className="h-full w-full object-cover rounded-lg"
      />
     
      <div className="flex flex-col items-center justify-center text-gray-500">
        <svg
          className="w-8 h-8 mb-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path d="M12 16V4m0 0l-4 4m4-4l4 4M4 20h16" />
        </svg>
        <p className="text-sm">Click to upload</p>
        <p className="text-xs text-gray-400">PNG, JPG (Max 2MB)</p>
      </div>
    
    {/* Hidden input */}
    <input
      type="file"
      name="file"
      accept="image/*"
    
      className="hidden"
    />
  </label>
</div>







    </div>
  )
}

export default page
