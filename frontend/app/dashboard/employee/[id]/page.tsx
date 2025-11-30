"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/Input";
import { employeeApi } from "@/lib/api/employee";
import { leaveApi } from "@/lib/api/leave";

type Leave = {
  id: number;
  reason: string;
  startDate: string;
  endDate: string;
};

type EmployeeDetail = {
  id: number;
  firstName: string;
  lastName?: string;
  email: string;
  phoneNumber: string;
  address: string;
  gender: "Male" | "Female";
  Leave: Leave[];
};

type ModalType = "editEmployee" | "deleteEmployee" | "editLeave" | "deleteLeave" | "addLeave" | null;

export default function EmployeeDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [employee, setEmployee] = useState<EmployeeDetail | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [modalMessage, setModalMessage] = useState("");
  const [selectedLeave, setSelectedLeave] = useState<Leave | null>(null);

  const [editEmployeeData, setEditEmployeeData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    gender: "Male" as "Male" | "Female",
  });

  const [editLeaveData, setEditLeaveData] = useState({ reason: "", startDate: "", endDate: "" });
  const [newLeaveData, setNewLeaveData] = useState({ reason: "", startDate: "", endDate: "" });

  const fetchEmployee = async () => {
    try {
      const res = await employeeApi.getById(Number(params.id));
      const data = res.data.data || res.data;
      setEmployee(data);
      setEditEmployeeData({
        firstName: data.firstName,
        lastName: data.lastName || "",
        email: data.email,
        phoneNumber: data.phoneNumber,
        address: data.address,
        gender: data.gender,
      });
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchEmployee(); }, [params.id]);

  const openModal = (type: ModalType, message: string, data?: Leave | EmployeeDetail) => {
    setModalType(type);
    setModalMessage(message);

    if (type === "editEmployee" || type === "deleteEmployee") {
      if (data && "firstName" in data) {
        setEditEmployeeData({
          firstName: data.firstName,
          lastName: data.lastName || "",
          email: data.email,
          phoneNumber: data.phoneNumber,
          address: data.address,
          gender: data.gender,
        });
        setEmployee(data);
      }
      setSelectedLeave(null);
    } else if (type === "editLeave" || type === "deleteLeave") {
      if (data && "startDate" in data) {
        setSelectedLeave(data);
        setEditLeaveData({
          reason: data.reason,
          startDate: data.startDate,
          endDate: data.endDate,
        });
      }
    } else if (type === "addLeave") {
      setNewLeaveData({ reason: "", startDate: "", endDate: "" });
      setSelectedLeave(null);
    }

    setShowModal(true);
  };

  // Employee Handlers
  const handleEditEmployee = async () => {
    if (!employee) return;
    try {
      await employeeApi.update(employee.id, editEmployeeData);
      setShowModal(false);
      fetchEmployee();
    } catch (err) { console.error(err); }
  };

  const handleDeleteEmployee = async () => {
    if (!employee) return;
    try {
      await employeeApi.delete(employee.id);
      setShowModal(false);
      router.push("/dashboard/employee");
    } catch (err) { console.error(err); }
  };

  // Leave Handlers
  const handleEditLeave = async () => {
    if (!selectedLeave) return;
    try {
      await leaveApi.update(selectedLeave.id, editLeaveData);
      setShowModal(false);
      fetchEmployee();
    } catch (err) { console.error(err); }
  };

  const handleDeleteLeave = async (leaveId: number) => {
    try {
      await leaveApi.delete(leaveId);
      fetchEmployee();
    } catch (err) { console.error(err); }
  };

  const handleAddLeave = async () => {
    if (!employee) return;
    try {
      await leaveApi.create({
        ...newLeaveData,
        employeeId: employee.id
      });
      setShowModal(false);
      fetchEmployee();
    } catch (err) { console.error(err); }
  };

  if (!employee) return <p className="text-white p-6">Loading...</p>;

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <Sidebar />

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-4">{employee.firstName} {employee.lastName}</h1>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <p><span className="font-semibold">Email:</span> {employee.email}</p>
          <p><span className="font-semibold">Phone:</span> {employee.phoneNumber}</p>
          <p><span className="font-semibold">Address:</span> {employee.address}</p>
          <p><span className="font-semibold">Gender:</span> {employee.gender}</p>
        </div>

        <div className="mb-6 space-x-2">
          <Button variant="warning" onClick={() => openModal("editEmployee", "Edit Employee", employee)}>Edit Employee</Button>
          <Button variant="danger" onClick={() => openModal("deleteEmployee", "Are you sure?", employee)}>Delete Employee</Button>
          <Button variant="primary" onClick={() => openModal("addLeave", "Add Leave")}>Add Leave</Button>
        </div>

        <hr className="border-gray-600 my-8" />

        <h2 className="text-xl font-semibold mb-2">Leaves Taken ({employee.Leave.length})</h2>
        {employee.Leave.length === 0 ? (
          <p>No leaves taken yet.</p>
        ) : (
          <table className="w-full table-auto border-collapse bg-[#1e293b] rounded-xl overflow-hidden">
            <thead>
              <tr className="text-left border-b border-gray-600">
                <th className="py-2 px-4">Reason</th>
                <th className="py-2 px-4">Start Date</th>
                <th className="py-2 px-4">End Date</th>
                <th className="py-2 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employee.Leave.map(leave => (
                <tr key={leave.id} className="border-b border-gray-700 hover:bg-[#334155] transition-colors">
                  <td className="py-2 px-4">{leave.reason}</td>
                  <td className="py-2 px-4">{new Date(leave.startDate).toLocaleDateString()}</td>
                  <td className="py-2 px-4">{new Date(leave.endDate).toLocaleDateString()}</td>
                  <td className="py-2 px-4 text-center space-x-2">
                    <Button
                      variant="warning"
                      onClick={() => openModal("editLeave", "Edit Leave", leave)}>
                        Edit
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => openModal("deleteLeave", "Are you sure?", leave)}>
                        Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Modals */}
        {modalType === "editEmployee" && employee && (
          <Modal title="Edit Employee" show={showModal} onClose={() => setShowModal(false)}>
            <div className="flex flex-col gap-3">
              <Input
                label="First Name"
                placeholder="First Name"
                value={editEmployeeData.firstName}
                onChange={e => setEditEmployeeData({...editEmployeeData, firstName: e.target.value})}
              />
              <Input
                label="Last Name"
                placeholder="Last Name"
                value={editEmployeeData.lastName}
                onChange={e => setEditEmployeeData({...editEmployeeData, lastName: e.target.value})}
              />
              <Input
                label="Email"
                placeholder="Email"
                type="email"
                value={editEmployeeData.email}
                onChange={e => setEditEmployeeData({...editEmployeeData, email: e.target.value})}
              />
              <Input
                label="Phone"
                placeholder="Phone"
                value={editEmployeeData.phoneNumber}
                onChange={e => setEditEmployeeData({...editEmployeeData, phoneNumber: e.target.value})}
              />
              <Input
                label="Address"
                placeholder="Address"
                value={editEmployeeData.address}
                onChange={e => setEditEmployeeData({...editEmployeeData, address: e.target.value})}
              />
              <div className="flex flex-col">
                <label className="mb-1 font-semibold text-gray-700">Gender</label>
                <select
                  className="p-2 rounded bg-white text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={editEmployeeData.gender}
                  onChange={e => setEditEmployeeData({...editEmployeeData, gender: e.target.value as "Male"|"Female"})}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div className="flex justify-center gap-4 mt-4">
                <Button variant="warning" onClick={handleEditEmployee}>Save</Button>
              </div>
            </div>
          </Modal>
        )}

        {modalType === "deleteEmployee" && employee && (
          <Modal title="Confirm Delete" show={showModal} onClose={() => setShowModal(false)}>
            <p className="mb-6">{modalMessage}</p>
            <div className="flex justify-center gap-4">
              <Button variant="danger" onClick={handleDeleteEmployee}>Yes</Button>
            </div>
          </Modal>
        )}

        {modalType === "editLeave" && selectedLeave && (
          <Modal title="Edit Leave" show={showModal} onClose={() => setShowModal(false)}>
            <div className="flex flex-col gap-3">
              <Input
                label="Reason"
                placeholder="Reason"
                value={editLeaveData.reason}
                onChange={e => setEditLeaveData({...editLeaveData, reason: e.target.value})}
              />
              <Input
                label="Start Date"
                type="date"
                value={editLeaveData.startDate.split("T")[0]}
                onChange={e => setEditLeaveData({...editLeaveData, startDate: e.target.value})}
              />
              <Input
                label="End Date"
                type="date"
                value={editLeaveData.endDate.split("T")[0]}
                onChange={e => setEditLeaveData({...editLeaveData, endDate: e.target.value})}
              />
              <div className="flex justify-center gap-4 mt-4">
                <Button variant="warning" onClick={handleEditLeave}>Save</Button>
              </div>
            </div>
          </Modal>
        )}

        {modalType === "addLeave" && (
          <Modal title="Add Leave" show={showModal} onClose={() => setShowModal(false)}>
            <div className="flex flex-col gap-3">
              <Input
                label="Reason"
                placeholder="Reason"
                value={newLeaveData.reason}
                onChange={e => setNewLeaveData({...newLeaveData, reason: e.target.value})}
              />
              <Input
                label="Start Date"
                type="date"
                value={newLeaveData.startDate}
                onChange={e => setNewLeaveData({...newLeaveData, startDate: e.target.value})}
              />
              <Input
                label="End Date"
                type="date"
                value={newLeaveData.endDate}
                onChange={e => setNewLeaveData({...newLeaveData, endDate: e.target.value})}
              />
              <div className="flex justify-center gap-4 mt-4">
                <Button variant="primary" onClick={handleAddLeave}>Add</Button>
              </div>
            </div>
          </Modal>
        )}

        {modalType === "deleteLeave" && selectedLeave && (
          <Modal title="Confirm Delete" show={showModal} onClose={() => setShowModal(false)}>
            <p className="mb-6">{modalMessage}</p>
            <div className="flex justify-center gap-4">
              <Button variant="danger" onClick={() => handleDeleteLeave(selectedLeave.id)}>Yes</Button>
            </div>
          </Modal>
        )}

      </div>
    </div>
  );
}
