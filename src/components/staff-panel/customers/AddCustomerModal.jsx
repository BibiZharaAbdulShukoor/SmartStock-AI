import { useState } from "react";
import { X, UserPlus } from "lucide-react";

export default function AddCustomerModal({ open = true, onClose, onSave }) {
  const [form, setForm] = useState({ name:"", email:"", phone:"", address:"", type:"Regular", notes:"" });
  if (!open) return null;
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    onSave?.(form);
  };
  const field = "w-full rounded-xl border border-[#d9ded5] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#71856b]";
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
      <form onSubmit={submit} className="max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto rounded-2xl bg-[#fff] p-6 shadow-xl">
        <div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-lg font-bold text-[#252d27]"><UserPlus size={20}/> Add Customer</h2><button type="button" onClick={onClose}><X/></button></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <input className={field} name="name" value={form.name} onChange={change} placeholder="Full name" required/>
          <input className={field} name="email" type="email" value={form.email} onChange={change} placeholder="Email address"/>
          <input className={field} name="phone" value={form.phone} onChange={change} placeholder="Phone number" required/>
          <select className={field} name="type" value={form.type} onChange={change}><option>Regular</option><option>Premium</option><option>VIP</option></select>
          <input className={`${field} sm:col-span-2`} name="address" value={form.address} onChange={change} placeholder="Address"/>
          <textarea className={`${field} sm:col-span-2`} name="notes" value={form.notes} onChange={change} placeholder="Additional notes" rows={3}/>
        </div>
        <div className="flex justify-end gap-2"><button type="button" onClick={onClose} className="rounded-xl border px-4 py-2 text-sm">Cancel</button><button className="rounded-xl bg-[#5f6f5c] px-5 py-2 text-sm font-semibold text-white">Save Customer</button></div>
      </form>
    </div>
  );
}
