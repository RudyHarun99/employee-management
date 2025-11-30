"use client";

import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/Input";
import { employeeApi } from "@/lib/api/employee";

type Employee = {
  id: number;
  firstName: string;
  lastName?: string;
  email: string;
  phoneNumber?: string;
  address?: string;
  gender?: "Male" | "Female";
  Leave: { id: number; reason: string }[];
};

export default function DashboardPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal
  const [showModal, setShowModal] = useState(false);

  // New Employee form
  const [newEmployeeData, setNewEmployeeData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    gender: "Male" as "Male" | "Female",
  });

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await employeeApi.getAll();
      
      setEmployees(res.data.data || res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAddEmployee = async () => {
    try {
      await employeeApi.create(newEmployeeData);

      setShowModal(false);
      fetchEmployees();
      setNewEmployeeData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        address: "",
        gender: "Male",
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-[#0f172a] text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="flex-1 p-8 bg-[#0f172a]">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Employees</h1>
            <Button variant="primary" onClick={() => setShowModal(true)}>Add Employee</Button>
          </div>

          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="overflow-x-auto bg-[#1e293b] p-6 rounded-xl shadow">
              <table className="w-full table-auto border-collapse">
                <thead>
                  <tr className="text-left border-b border-gray-600">
                    <th className="py-2 px-4">No</th>
                    <th className="py-2 px-4">Name</th>
                    <th className="py-2 px-4">Email</th>
                    <th className="py-2 px-4">Leaves Taken</th>
                    <th className="py-2 px-4">Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp, idx) => (
                    <tr
                      key={emp.id}
                      className="border-b border-gray-700 hover:bg-[#334155] transition-colors"
                    >
                      <td className="py-2 px-4">{idx + 1}</td>
                      <td className="py-2 px-4">{emp.firstName} {emp.lastName}</td>
                      <td className="py-2 px-4">{emp.email}</td>
                      <td className="py-2 px-4">{emp.Leave.length}</td>
                      <td className="py-2 px-4 text-center">
                        <a
                          href={`/dashboard/employee/${emp.id}`}
                          className="bg-[#3b82f6] text-white px-3 py-1 rounded hover:bg-[#2563eb] transition-colors"
                        >
                          Detail
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Add Employee Modal */}
          <Modal
            title="Add New Employee"
            show={showModal}
            onClose={() => setShowModal(false)}
          >
            <div className="flex flex-col gap-3">
              <Input
                label="First Name"
                placeholder="First Name"
                value={newEmployeeData.firstName}
                onChange={e => setNewEmployeeData({ ...newEmployeeData, firstName: e.target.value })}
              />
              <Input
                label="Last Name"
                placeholder="Last Name"
                value={newEmployeeData.lastName}
                onChange={e => setNewEmployeeData({ ...newEmployeeData, lastName: e.target.value })}
              />
              <Input
                label="Email"
                placeholder="Email"
                type="email"
                value={newEmployeeData.email}
                onChange={e => setNewEmployeeData({ ...newEmployeeData, email: e.target.value })}
              />
              <Input
                label="Phone Number"
                placeholder="Phone Number"
                value={newEmployeeData.phoneNumber}
                onChange={e => setNewEmployeeData({ ...newEmployeeData, phoneNumber: e.target.value })}
              />
              <Input
                label="Address"
                placeholder="Address"
                value={newEmployeeData.address}
                onChange={e => setNewEmployeeData({ ...newEmployeeData, address: e.target.value })}
              />
              <div className="flex flex-col">
                <label className="mb-1 font-semibold text-gray-700">Gender</label>
                <select
                  className="p-2 rounded bg-white text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={newEmployeeData.gender}
                  onChange={e => setNewEmployeeData({ ...newEmployeeData, gender: e.target.value as "Male" | "Female" })}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div className="flex justify-center gap-4 mt-4">
                <Button variant="primary" onClick={handleAddEmployee}>Add</Button>
              </div>
            </div>
          </Modal>
        </main>
      </div>
    </div>
  );
}
