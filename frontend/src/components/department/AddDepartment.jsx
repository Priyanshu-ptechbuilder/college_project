import React,{useState} from "react";
import axios from "axios"
import {useNavigate} from 'react-router-dom'

const AddDepartment = () => {
  const [department, setDepartment] =useState({
    dep_name: '',
    description: ''
  })
  const navigate = useNavigate();

  const handleChange=(e) => {
    const {name, value}=e.target;
    setDepartment({...department,[name]: value})

  }
  

  const handleSubmit =async (e) => {
    e.preventDefault()
        if (!department.dep_name.trim()) {
      alert('Department name is required');
      return;
    }

    try{
      const response = await axios.post('http://localhost:5000/api/department/add', department,{
        headers: {
          "Authorization": `Bearer ${localStorage.getItem('token')}`  // Fixed syntax
        }
      })
      if(response.data.success){
        navigate("/admin-dashboard/departments")
      }

    }catch(error){
      if(error.response && !error.response.data.success){
        alert(error.response.data.error)
      }
    }
  }



  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
          Add Department
        </h3>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="dep_name"
              className="block text-gray-700 font-medium mb-2"
            >
              Department Name
            </label>
            <input
              type="text"
              placeholder="Enter Dept Name"
              name="dep_name"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-700"
            />
          </div>
          <div>
            <label
              htmlFor="description"
              className="block text-gray-700 font-medium mb-2"
            >
              Description
            </label>
            <textarea
              name="description"
              placeholder="Description"
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-700 resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-2.5 rounded-lg font-medium hover:bg-teal-700 transition duration-200"
          >
            Add Department
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDepartment;
