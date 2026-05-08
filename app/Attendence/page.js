import React from 'react'

const page = () => {
  return (
    <div>
      
     
<div className="w-full p-4">
  <div className="flex gap-4">

    {/* Card */}
    <div className="flex-1 bg-gradient-to-r from-blue-200 to-blue-400 shadow-md rounded-xl p-5 border border-gray-100 hover:shadow-lg transition">

      {/* Top Section */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-sm font-medium text-gray-500">
          Total Employees
        </h1>

        {/* Icon */}
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-600">
          👤
        </div>
      </div>

      {/* Main Value */}
      <h2 className="text-2xl font-bold text-gray-800">
        24
      </h2>

      {/* Sub text */}
      <p className="text-sm text-gray-500 mt-1">
        +2 added this month
      </p>

    </div>
<div className="flex-1 bg-gradient-to-r from-green-300 to-green-500 shadow-md rounded-xl p-5 border border-gray-100 hover:shadow-lg transition">

      {/* Top Section */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-sm font-medium text-gray-500">
          Total Employees
        </h1>

        {/* Icon */}
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-600">
          👤
        </div>
      </div>

      {/* Main Value */}
      <h2 className="text-2xl font-bold text-gray-800">
        24
      </h2>

      {/* Sub text */}
      <p className="text-sm text-gray-500 mt-1">
        +2 added this month
      </p>

    </div>
<div className="flex-1 bg-gradient-to-r from-red-500 to-red-600 shadow-md rounded-xl p-5 border border-gray-100 hover:shadow-lg transition">

      {/* Top Section */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-sm font-medium text-gray-500">
          Total Employees
        </h1>

        {/* Icon */}
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-600">
          👤
        </div>
      </div>

      {/* Main Value */}
      <h2 className="text-2xl font-bold text-gray-800">
        24
      </h2>

      {/* Sub text */}
      <p className="text-sm text-gray-500 mt-1">
        +2 added this month
      </p>

    </div>
<div className="flex-1 bg-gradient-to-l from-orange-300 to-yellow-600 shadow-md rounded-xl p-5 border border-gray-100 hover:shadow-lg transition">

      {/* Top Section */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-sm font-medium text-gray-500">  
          On leave
        </h1>

        {/* Icon */}
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-600">
          👤
        </div>
      </div>

      {/* Main Value */}
      <h2 className="text-2xl font-bold text-gray-800">
        24
      </h2>

      {/* Sub text */}
      <p className="text-sm text-gray-500 mt-1">
        +2 added this month
      </p>

    </div>

  </div>
</div>

<div className="bg-white p-4 rounded-2xl shadow-md my-4">

  
  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
    
    {/* Search Input */}
    <div className="md:col-span-3">
      <input
        type="text"
        placeholder="Search by name, position or department"
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Category Select */}
    <select className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
      <option value="all">All Categories</option>
      <option value="hr">HR</option>
      <option value="it">IT</option>
      <option value="finance">Finance</option>
    </select>

    {/* Status Select */}
    <select className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
      <option value="all">Status</option>
      <option value="active">Active</option>
      <option value="inactive">Inactive</option>
    </select>

  </div>
</div>

<div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
  {/* Header */}
<div className="flex justify-between items-center m-4">
  <h1 className="text-4xl font-bold">Attendance</h1>

  <p className="text-gray-500">
    {new Date().toLocaleTimeString()}
  </p>
</div>
 
  <div className="grid grid-cols-5 bg-gray-100 px-6 py-4 text-gray-700 font-semibold text-sm uppercase tracking-wide">
    <p>Employee</p>
     <p>Date</p>
    <p>check in</p>
    <p>check out</p>
    <p>Status</p>
   
  </div>

  {/* Employee List */}

    <div
  
      className="grid grid-cols-5 items-center px-6 py-4 border-b border-gray-200 hover:bg-gray-50 transition-all duration-200"
    >
      {/* Employee Name */}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
          
        </div>

        <div>
          <h1 className="font-semibold text-gray-800">name</h1>
          <p className="text-sm text-gray-500">email</p>
        </div>
      </div>

      {/* Employee ID */}
      <p className="text-gray-700 font-medium">213</p>

      {/* Department */}
      <div>
        <span
          className={`px-3 py-1 text-sm rounded-full font-medium `}
        >
        321132
        </span>
      </div>

      {/* Position */}
      

      {/* Status */}
      <div>
        <span
          className={`px-3 py-1 text-sm rounded-full font-medium `}
        >
213
        </span>
      </div>
<p>adas</p>
      {/* Actions */}
    
    </div>

</div>
  
    </div>
  )
}

export default page
