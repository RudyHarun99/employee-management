"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/Input";
import { adminApi } from "@/lib/api/admin";

type AdminDetail = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
  gender: "Male" | "Female";
};

type ModalType = "editAdmin" | "deleteAdmin" | null;

export default function AdminDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [admin, setAdmin] = useState<AdminDetail | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [modalMessage, setModalMessage] = useState("");

  const [editAdminData, setEditAdminData] = useState({ firstName: "", lastName: "", email: "", birthDate: "", gender: "Male" as "Male" | "Female" });

  const fetchAdmin = async () => {
    try {
      const res = await adminApi.getById(Number(params.id));
      const data = res.data.data || res.data;
      setAdmin(data);
      setEditAdminData({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        birthDate: data.birthDate.split("T")[0],
        gender: data.gender,
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchAdmin(); }, [params.id]);

  const openModal = (type: ModalType, message?: string) => {
    setModalType(type);
    setModalMessage(message || "");
    setShowModal(true);
  };

  const handleEditAdmin = async () => {
    if (!admin) return;
    try {
      await adminApi.update(admin.id, editAdminData);
      setShowModal(false);
      fetchAdmin();
    } catch (err) {
      console.error(err);
      alert("Failed to edit admin");
    }
  };

  const handleDeleteAdmin = async () => {
    if (!admin) return;
    try {
      await adminApi.delete(admin.id);
      setShowModal(false);
      router.push("/dashboard/admin");
    } catch (err) {
      console.error(err);
      alert("Failed to delete admin");
    }
  };

  if (!admin) return <p className="text-white p-6">Loading...</p>;

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-4">{admin.firstName} {admin.lastName}</h1>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <p><span className="font-semibold">First Name:</span> {admin.firstName}</p>
          <p><span className="font-semibold">Last Name:</span> {admin.lastName}</p>
          <p><span className="font-semibold">Email:</span> {admin.email}</p>
          <p><span className="font-semibold">Birth Date:</span> {new Date(admin.birthDate).toLocaleDateString()}</p>
          <p><span className="font-semibold">Gender:</span> {admin.gender}</p>
        </div>

        <div className="mb-6 space-x-2">
          <Button variant="warning" onClick={() => openModal("editAdmin")}>Edit Admin</Button>
          <Button variant="danger" onClick={() => openModal("deleteAdmin", "Are you sure you want to delete this admin?")}>Delete Admin</Button>
        </div>

        {/* Edit Modal */}
        {modalType === "editAdmin" && admin && (
          <Modal title="Edit Admin" show={showModal} onClose={() => setShowModal(false)}>
            <div className="flex flex-col gap-3">
              <Input label="First Name" placeholder="First Name" value={editAdminData.firstName} onChange={e => setEditAdminData({...editAdminData, firstName: e.target.value})}/>
              <Input label="Last Name" placeholder="Last Name" value={editAdminData.lastName} onChange={e => setEditAdminData({...editAdminData, lastName: e.target.value})}/>
              <Input label="Email" placeholder="Email" type="email" value={editAdminData.email} onChange={e => setEditAdminData({...editAdminData, email: e.target.value})}/>
              <Input label="Birth Date" placeholder="Birth Date" type="date" value={editAdminData.birthDate} onChange={e => setEditAdminData({...editAdminData, birthDate: e.target.value})}/>
              <select className="p-2 rounded text-black" value={editAdminData.gender} onChange={e => setEditAdminData({...editAdminData, gender: e.target.value as "Male"|"Female"})}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <div className="flex justify-center gap-4 mt-4">
                <Button variant="warning" onClick={handleEditAdmin}>Save</Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Delete Modal */}
        {modalType === "deleteAdmin" && admin && (
          <Modal title="Confirm Delete" show={showModal} onClose={() => setShowModal(false)}>
            <p className="mb-6">{modalMessage}</p>
            <div className="flex justify-center gap-4">
              <Button variant="danger" onClick={handleDeleteAdmin}>Yes</Button>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
}
