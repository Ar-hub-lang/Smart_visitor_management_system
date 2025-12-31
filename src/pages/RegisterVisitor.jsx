import { useState } from "react";
import VisitorForm from "../components/VisitorForm";
import QRDisplay from "../components/QRDisplay"; // keep this if you want to separate QR display
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { QRCodeCanvas } from "qrcode.react"; // <-- import QRCodeCanvas

export default function RegisterVisitor() {
  const [visitor, setVisitor] = useState(null);

  return (
    <>
      <VisitorForm onSuccess={setVisitor} />
      
      {/* Only show QR code if visitor is registered */}
      {visitor && <QRCodeCanvas value={visitor._id} size={180} className="mx-auto mt-4" />}
      
      <ToastContainer position="top-right" />
    </>
  );
}

