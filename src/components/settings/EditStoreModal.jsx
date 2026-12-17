import { useState } from "react";
import { X } from "lucide-react";

export default function EditStoreModal({ value, onClose, onSave }) {
  const [form, setForm] = useState(value);
  const update = (key, next) => setForm(prev => ({ ...prev, [key]: next }));
  const fields = [["storeName","Store Name"],["email","Email"],["phone","Phone"],["address","Address"],["website","Website"]];
  return (
    <div className="settings-modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <form className="settings-modal" onSubmit={e => { e.preventDefault(); onSave(form); }}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close"><X /></button>
        <h2>Edit Store Information</h2>
        <p>Update the public information for your boutique.</p>
        {fields.map(([key,label]) => (
          <label className="settings-field" key={key}><span>{label}</span>
            <input value={form[key] || ""} onChange={e => update(key,e.target.value)} />
          </label>
        ))}
        <label className="settings-field"><span>Description</span>
          <textarea rows="3" value={form.description || ""} onChange={e => update("description",e.target.value)} />
        </label>
        <div className="modal-actions">
          <button type="button" className="outline-action" onClick={onClose}>Cancel</button>
          <button type="submit" className="primary-button">Save Changes</button>
        </div>
      </form>
    </div>
  );
}
