// import React, { useState, useEffect } from "react";
// import axios from "axios";

// function EmployeeTable() {
//   // =========================
//   // STATE
//   // =========================
//   const [employees, setEmployees] = useState([]);

//   const [formData, setFormData] = useState({
//     name: "",
//     role: "",
//     department: "",
//     status: "",
//     email: "",
//     joinDate: ""
//   });

//   // =========================
//   // FETCH EMPLOYEES (ON LOAD)
//   // =========================
//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/employees");
//       setEmployees(res.data);
//     } catch (error) {
//       console.error("Error fetching employees:", error);
//     }
//   };

//   // =========================
//   // FORM HANDLERS
//   // =========================
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/employees",
//         formData
//       );

//       // update UI immediately
//       setEmployees([...employees, res.data]);

//       // clear form
//       setFormData({
//         name: "",
//         role: "",
//         department: "",
//         status: "",
//         email: "",
//         joinDate: ""
//       });
//     } catch (error) {
//       console.error("Error adding employee:", error);
//     }
//   };

//   // =========================
//   // UI
//   // =========================
//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Employee Management</h2>

//       {/* ADD EMPLOYEE FORM */}
//       <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
//         <input
//           name="name"
//           placeholder="Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="role"
//           placeholder="Role"
//           value={formData.role}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="department"
//           placeholder="Department"
//           value={formData.department}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="status"
//           placeholder="Status"
//           value={formData.status}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="email"
//           type="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="joinDate"
//           type="date"
//           value={formData.joinDate}
//           onChange={handleChange}
//           required
//         />

//         <button type="submit">Add Employee</button>
//       </form>

//       {/* EMPLOYEE TABLE */}
//       <table border="1" cellPadding="10" cellSpacing="0" width="100%">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Role</th>
//             <th>Department</th>
//             <th>Status</th>
//             <th>Email</th>
//             <th>Join Date</th>
//           </tr>
//         </thead>
//         <tbody>
//           {employees.length === 0 ? (
//             <tr>
//               <td colSpan="6" align="center">
//                 No employees found
//               </td>
//             </tr>
//           ) : (
//             employees.map((emp) => (
//               <tr key={emp.id || emp._id}>
//                 <td>{emp.name}</td>
//                 <td>{emp.role}</td>
//                 <td>{emp.department}</td>
//                 <td>{emp.status}</td>
//                 <td>{emp.email}</td>
//                 <td>{emp.joinDate}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default EmployeeTable;

