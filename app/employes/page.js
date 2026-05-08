
"use client"



import { fetchEmployees } from '../../component/Get';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

import sad from '../asset/furqanss.jpg'
import { useDispatch, useSelector } from 'react-redux';
import { Single ,Dynmic} from '../store/Counter';
import All from '../../component/All';

const page = () => {
  const use=useDispatch()
  const single =useSelector((state) => state.counter.single)
   const dynmics =useSelector((state) => state.counter.multi)

    const [Status, setStatus] = useState("all");
const [Employ, setEmployees] = useState([]);
const [Filter, setFilter] = useState([]);
    const [Category, setCategory] = useState("all");
    const [Search, setSearch] = useState("");
const [showModal, setShowModal] = useState(false);
const [change, setchange] = useState(false);
  const [form, setForm] = useState({
    name: "",
    position: "",
    department: "",
 
description:""  ,
phone:"",
status:"" ,

joinDate:""
  });

console.log(form)

function Dynmics(type,id) {
  if (type === "add") {
console.log(type,"add")
   use(Dynmic(type))

   setForm({name: "", position: ""
, department: ""})
 setShowModal(true);
  }
  if (type === "edit") {
    const sadsa=[...Employ]
const emp = sadsa.find((e) => e.id === id);

setForm({ name: emp.name, position: emp.
position, department: emp.department });
 setShowModal(true);
console.log(type,"edit")
   use(Dynmic(type))

  }

}






  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit =async (e) => {
    e.preventDefault();
    console.log("Employee Data:", form);

    if(dynmics === "add"){
     const datasd=  await fetch('/api/employ', {
  method: 'POST',

  body: JSON.stringify(form),
})
console.log("Response:", datasd);
if (datasd.ok) {
   setForm({ name: "", position: "", department: "" });
    setShowModal(false);

    const datadsss= await datasd.json();
setEmployees((prev) => [...prev, ...datadsss.data])
setFilter((prev) => [...prev, ...datadsss.data])
}


  
    }


      if (dynmics === "edit") {
        console.log("edit inside api");
      }
  }
useEffect( () => {
  async function daad(params) {
      const datads = await fetchEmployees();

      if(datads){console.log("Fetched Employees:", datads);
setEmployees((prev) => [...prev, ...datads]); 
setFilter((prev) => [...prev, ...datads]);}
console.log("not found")
  }


daad()
}, []);
//     const employees = [
//   {
//     id: "EMP001",
//     name: "John Doe",
//     department: "IT",
//     position: "Frontend Developer",
//     status: "Active",
//   },
//   {
//     id: "EMP002",
//     name: "Sarah Smith",
//     department: "HR",
//     position: "HR Manager",
//     status: "Active",
//   },
//   {
//     id: "EMP003",
//     name: "Michael Brown",
//     department: "Finance",
//     position: "Accountant",
//     status: "Inactive",
//   },
//   {
//     id: "EMP004",
//     name: "Emily Johnson",
//     department: "Marketing",
//     position: "SEO Specialist",
//     status: "Active",
//   },
//   {
//     id: "EMP001",
//     name: "John Doe",
//     department: "IT",
//     position: "Frontend Developer",
//     status: "Active",
//   },
//   {
//     id: "EMP002",
//     name: "Sarah Smith",
//     department: "HR",
//     position: "HR Manager",
//     status: "Active",
//   },
//   {
//     id: "EMP003",
//     name: "Michael Brown",
//     department: "Finance",
//     position: "Accountant",
//     status: "Inactive",
//   },
//   {
//     id: "EMP004",
//     name: "Emily Johnson",
//     department: "Marketing",
//     position: "SEO Specialist",
//     status: "Active",
//   },
//   {
//     id: "EMP001",
//     name: "John Doe",
//     department: "IT",
//     position: "Frontend Developer",
//     status: "Active",
//   },
//   {
//     id: "EMP002",
//     name: "Sarah Smith",
//     department: "HR",
//     position: "HR Manager",
//     status: "Active",
//   },
//   {
//     id: "EMP003",
//     name: "Michael Brown",
//     department: "Finance",
//     position: "Accountant",
//     status: "Inactive",
//   },
//   {
//     id: "EMP004",
//     name: "Emily Johnson",
//     department: "Marketing",
//     position: "SEO Specialist",
//     status: "Active",
//   },
// ];
function view(id) {
 
const emp = Employ.find((e) => e.id === id);
use(Single(emp))


setchange(true)
console.log("Viewing Employee:", emp);

}



useEffect(() => {

const dats= Employ.filter((emp) => {
const searchs = Search.toLowerCase() === "" || emp.name.toLowerCase().includes(Search.toLowerCase()) 
const statuss = Status.toLowerCase()=== "all"||emp.status.toLowerCase() === Status.toLowerCase();

const department= Category.toLowerCase() === "all"||emp.department.toLowerCase() === Category.toLowerCase();

return searchs && statuss && department;
})

setFilter(dats);
}, [Status, Category, Search]);



const DEPARTMENT_STYLES = {
  IT: "text-blue-600 font-semibold bg-blue-100",
  HR: "text-purple-600 font-semibold bg-purple-100",
  Finance: "text-emerald-600 font-semibold bg-emerald-100",
  Marketing: "text-pink-600 font-semibold bg-pink-100",
};
const status = {
  Active: "text-green-600 font-semibold bg-green-100",
  Inactive: "text-red-600 font-semibold bg-red-100",
};
  return (
<div className="w-full   min-h-screen p-6">
<All/>
  <h1 className="text-2xl font-semibold ml-2 mb-6">
    Employees
  </h1>
<div className='bg-gray-400 border-2 border-gray-400 p-4 rounded-2xl '>
  {/* Filters Row */}
  <div className=" flex flex-wrap justify-between items-center gap-4">
    {/* Search */}
    <input
      type="text"
      placeholder="Search employees"
      className="bg-gray-200  px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
   onChange={(s)=> setSearch(s.target.value) }
   
   />

    {/* Category */}
    <select value={Category} onChange={(e)=> setCategory(e.target.value)} className="bg-gray-200   px-4 py-2 rounded-md focus:outline-none">
      <option value="all">All Categories</option>
      <option value="hr">HR</option>
        <option value="it">IT</option>
 

        <option value="finance">Finance</option>
    </select>

    {/* Place */}
    <select value={Status} onChange={(e)=> setStatus(e.target.value)} className="bg-gray-200 px-4 py-2 rounded-md focus:outline-none">
      <option  value="all">status</option>
      <option value="active">Active</option>
      <option value="inactive">Inactive</option>
    </select> 
<button onClick={() => Dynmics("add")} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Add employ</button>

  </div>

  {change && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
        
        <h2 className="mb-6 text-2xl font-semibold text-gray-800">
        View Employee
        </h2>
      

<div className='flex  gap-3 '>
<img src={sad} alt="Employee Image" className='flex-row' />
<div className='flex-col'>
<p>SOFTWARE ENGINEER</p>
<p>email</p>
</div>
</div>

<div className='grid grid-cols-2 gap-4 p-4 rounded-2xl  my-3'>


<div className=" w-full max-w-md">
  <h4 className="text-lg font-semibold text-gray-800 mb-4">
    Personal Details
  </h4>

  <div className="space-y-3">
    
    {/* Name */}
    <div className="flex justify-between ">
      <span className="text-gray-500 text-sm">Name</span>
      <span className="text-gray-800 font-medium">{single.name}</span>
    </div>

    {/* Position */}
    <div className="flex justify-between ">
      <span className="text-gray-500 text-sm">Position</span>
      <span className="text-gray-800 font-medium">{single.position}</span>
    </div>

    {/* Department */}
    <div className="flex justify-between ">
      <span className="text-gray-500 text-sm">Department</span>
      <span className="text-gray-800 font-medium">{single.department}</span>
    </div>

  </div>
</div>



<div className='w-full space-y-4 '>
  <h4 className='text-center uppercase'>Employee Details</h4>
<div className='space-y-2 mx-5'>
 <div className="flex justify-between  items-center p-2 ">
      <span className="text-gray-500 text-sm">Department</span>
      <span className="text-gray-800 font-medium">{single.department}</span>
    </div>
    <div className="flex justify-between  items-center p-2 ">
      <span className="text-gray-500 text-sm">Department</span>
      <span className="text-gray-800 font-medium">{single.department}</span>
    </div>
</div>

</div>

</div>
<button onClick={()=> setchange(false)} className= " bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600">
          Close
        </button>


    </div>
  </div>
  )}







      {/* Modal */}

{showModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
    <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
      <h2 className="mb-6 text-2xl font-semibold text-gray-800">
          {dynmics === "add" ? "Add Employee" : "Edit Employee"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        
        {/* Name */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-600">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-600">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Phone */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-600">Phone</label>
          <input
            type="number"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Birthdate */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-600">Join Date</label>
          <input
            type="date"
            name="birthdate"
            value={form.birthdate}
            onChange={handleChange}
            required
            className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Salary */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-600">Salary</label>
          <input
            type="number"
            name="salary"
            value={form.salary}
            onChange={handleChange}
            required
            className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Position */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-600">Position</label>
          <select
            name="position"
            value={form.position}
            onChange={handleChange}
            className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Position</option>
            <option value="Accountant">Accountant</option>
            <option value="Manager">Manager</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
          </select>
        </div>

        {/* Department */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-600">Department</label>
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            required
            className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Department</option>
            <option value="HR">HR</option>
            <option value="IT">IT</option>
            <option value="Finance">Finance</option>
          </select>
        </div>

        {/* Status */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-600">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            required
            className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Pending">Pending</option>
            <option value="On Leave">On Leave</option>
            <option value="Remote">Remote</option>
          </select>
        </div>

        {/* Description (Full Width) */}
        <div className="md:col-span-2 flex flex-col">
          <label className="mb-1 text-sm text-gray-600">Description</label>
          <textarea
            name="description"
            value={form.description}
            rows={4}
            onChange={handleChange}
            className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Buttons */}
        <div className="md:col-span-2 flex justify-end gap-2 pt-4">
          <button
            type="button"
            onClick={() => setShowModal(false)}
            className="rounded-md bg-gray-200 px-4 py-2 text-gray-700 hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            {dynmics === "add" ? "Add Employee" : "Edit Employee"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}



<div className="mt-6 uppercase  border-y-2 border-gray-400  grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6">
      <p>employes</p>
      <p> id</p>
      <p>department</p>
        <p>position</p>
        <p> status</p>
        <p>Action</p>
</div>


  {/* Employee Card */}
  
    {Filter.map((emp) => (
      <div  className="mt-6  border-b-2 border-gray-400 grid grid-cols-6 ">

       <h1>{emp.name}</h1>
         <p>{emp.id}</p>
            <p className={`w-fit px-2 mb-3 py-1 rounded-2xl ${DEPARTMENT_STYLES[emp.department]}`}>{emp.department}</p>
                <p>{emp.position}</p>
                <p className={`w-fit px-2 mb-3 py-1 rounded-2xl ${status[emp.status]}`}>{emp.status}</p>

<div className='grid grid-cols-3 gap-2   mx-auto '>
<button className='bg-blue-500 cursor-pointer text-white px-2 py-1 rounded-md hover:bg-blue-600' onClick={()=> view(emp.id)}>view</button>

<button className='bg-green-500 cursor-pointer text-white px-2 py-1 rounded-md hover:bg-green-600' onClick={() => Dynmics("edit", emp.id)}>edit</button>

<button className='bg-red-500 cursor-pointer text-white px-2 py-1 rounded-md hover:bg-red-600' onClick={() => Dynmics("delete", emp.id)}>delete</button>
</div>


      </div>
    ))}

</div>

</div>

  )
}

export default page
