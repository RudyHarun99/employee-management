"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/Input";
import { adminApi } from "@/lib/api/admin";

type Admin = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
  gender: "Male" | "Female";
  password: string;
};

export default function AdminDashboardPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newAdminData, setNewAdminData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    birthDate: "",
    gender: "Male" as "Male" | "Female",
    password: "",
  });

  const router = useRouter();

  const fetchAdmins = async () => {
    try {
      const res = await adminApi.getAll();
      setAdmins(res.data.data || res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAdmins(); }, []);

  const handleAddAdmin = async () => {
    try {
      await adminApi.register(newAdminData);
      setShowModal(false);
      fetchAdmins();
      setNewAdminData({
        firstName: "",
        lastName: "",
        email: "",
        birthDate: "",
        gender: "Male",
        password: "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to add new admin");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <Sidebar />

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Admin List</h1>

        <Button variant="primary" onClick={() => setShowModal(true)}>Add New Admin</Button>

        <div className="mt-6 overflow-x-auto bg-[#1e293b] p-6 rounded-xl shadow">
          {loading ? <p>Loading...</p> : (
            <table className="w-full table-auto border-collapse">
              <thead>
                <tr className="text-left border-b border-gray-600">
                  <th className="py-2 px-4">No</th>
                  <th className="py-2 px-4">Name</th>
                  <th className="py-2 px-4">Email</th>
                  <th className="py-2 px-4">Detail</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin, idx) => (
                  <tr key={admin.id} className="border-b border-gray-700 hover:bg-[#334155] transition-colors">
                    <td className="py-2 px-4">{idx + 1}</td>
                    <td className="py-2 px-4">{admin.firstName} {admin.lastName}</td>
                    <td className="py-2 px-4">{admin.email}</td>
                    <td className="py-2 px-4 text-center">
                      <Button variant="primary" onClick={() => router.push(`/dashboard/admin/${admin.id}`)}>Detail</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Modal Add Admin */}
        {showModal && (
          <Modal title="Add New Admin" show={showModal} onClose={() => setShowModal(false)}>
            <div className="flex flex-col gap-3">
              <Input
                label="First Name"
                placeholder="First Name"
                value={newAdminData.firstName}
                onChange={e => setNewAdminData({...newAdminData, firstName: e.target.value})}
              />
              <Input
                label="Last Name"
                placeholder="Last Name"
                value={newAdminData.lastName}
                onChange={e => setNewAdminData({...newAdminData, lastName: e.target.value})}
              />
              <Input
                label="Email"
                placeholder="Email"
                type="email"
                value={newAdminData.email}
                onChange={e => setNewAdminData({...newAdminData, email: e.target.value})}
              />
              <Input
                label="Password"
                placeholder="Password"
                type="password"
                value={newAdminData.password || ""}
                onChange={e => setNewAdminData({...newAdminData, password: e.target.value})}
              />
              <Input
                label="Birth Date"
                placeholder="Birth Date"
                type="date"
                value={newAdminData.birthDate}
                onChange={e => setNewAdminData({...newAdminData, birthDate: e.target.value})}
              />
              <select
                className="p-2 rounded text-black"
                value={newAdminData.gender}
                onChange={e => setNewAdminData({...newAdminData, gender: e.target.value as "Male"|"Female"})}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <div className="flex justify-center gap-4 mt-4">
                <Button variant="primary" onClick={handleAddAdmin}>Add</Button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
}
