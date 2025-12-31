import { QRCodeCanvas } from "qrcode.react";

export default function QRDisplay({ visitor }) {
  if (!visitor) return null;

  return (
    <div className="text-center mt-6">
      <h2 className="text-lg font-bold mb-2">Visitor QR Code</h2>
      <QRCode value={visitor._id} size={180} />
      <p className="mt-2">{visitor.name}</p>
    </div>
  );
}

