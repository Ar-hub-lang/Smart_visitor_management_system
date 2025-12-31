import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function VisitorForm({ onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/visitors", { name, email });
      toast.success("Visitor registered successfully!");
      setName("");
      setEmail("");
      if (onSuccess) onSuccess(res.data); 
    } catch (err) {
      toast.error("Failed to register visitor");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md max-w-md mx-auto mt-6">
      <h2 className="text-xl font-bold mb-4">Register Visitor</h2>
      <input
        type="text"
        placeholder="Visitor Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full border p-2 mb-4 rounded"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full border p-2 mb-4 rounded"
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Register
      </button>
    </form>
  );
}
