"use client"


import React, { useState } from 'react'

export const Pops = () => {
  const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({
      name: "",
      position: "",
      department: ""
    });

const [Mode, setMode] = useState("");
function Dynmic(type) {
  if (type === "add") {
    setShowModal(true);
    setMode("add");
 
  }else if (type === "edit") {

  setShowModal(true);
    setMode("edit");
  }

}
  const handleSubmit =async (e) => {
    e.preventDefault();
    console.log("Employee Data:", form);

    if (Mode === "add") {
      console.log("add inside api");
    }

      if (Mode === "edit") {
        console.log("edit inside api");
      }
    }
    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };
  
  return (
    <div>
         <button
        onClick={() => Dynmic("add")}
        className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
      >
        Add Employee
      </button>
  <button
        onClick={() => Dynmic("edit")}
        className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
      >
        Edit Employee
      </button>
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-xl font-semibold text-gray-800">
              {Mode === "add" ? "Add Employee" : "Edit Employee"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              />

              <input
                name="position"
                placeholder="Position"
                value={form.position}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              />
            
              <input
                name="department"
                placeholder="Department"
                value={form.department}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              />
              <div className="flex justify-end gap-2 pt-4">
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
                  {Mode === "add" ? "Add Employee" : "Edit Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}


