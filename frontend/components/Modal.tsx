import React from "react";
import { Button } from "@/components/Button";

type ModalProps = {
  title: string;
  show: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export const Modal = ({ title, show, onClose, children }: ModalProps) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/20" onClick={onClose}></div>
      <div className="relative bg-[#1e293b] p-6 rounded-lg w-96 text-center z-10">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        {children}
        <Button
          className="absolute top-2 right-2 text-white hover:text-gray-300"
          onClick={onClose}
        >
          ×
        </Button>
      </div>
    </div>
  );
};
