import { useNavigate } from 'react-router-dom'

export const columns =[
    {
        name: "S No.",
        selector: (row) => row.sno
    },
    {
        name: "Department Name",
        selector: (row) => row.dep_name
    },
    {
        name: "Action",
        selector: (row) => row.action
    },
]


// DataTable custom styles (use with customStyles={customStyles})
export const customStyles = {
  rows: {
    style: {
      minHeight: "56px",
    },
  },
  headCells: {
    style: {
      paddingLeft: "12px",
      paddingRight: "12px",
      fontWeight: 600, // bold header
      fontSize: "14px",
      textTransform: "none",
      whiteSpace: "normal",
    },
  },
  cells: {
    style: {
      paddingLeft: "12px",
      paddingRight: "12px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      whiteSpace: "normal",
      wordBreak: "break-word",
      fontWeight: 400, // medium weight for cell text
      fontSize: "14px",
    },
  },
};

export const DepartmentButtons =({DeptId}) => {
    const navigate =useNavigate()
    return (
        <div className ="flex space-x-3">
            <button className ="px-3 py-1 bg-teal-600 text-white font-medium"
            onClick={() =>
                navigate('/admin-dashboard/department/${DeptId}')
            }>Edit</button>
            <button className ="px-3 py-1 bg-red-600 text-white font-medium">Delete</button>
        </div>
    )
}