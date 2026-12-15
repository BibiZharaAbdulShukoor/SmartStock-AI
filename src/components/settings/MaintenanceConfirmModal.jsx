import { X, AlertTriangle } from "lucide-react";
export default function MaintenanceConfirmModal({ action, onClose, onConfirm }) {
  return <div className="settings-modal-backdrop" role="presentation" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="settings-modal"><button className="modal-close" type="button" onClick={onClose}><X/></button><div className="modal-warning-icon"><AlertTriangle/></div><h2>{action}?</h2><p>This is a frontend-only preview. No cache, database, or server data will be changed.</p><div className="modal-actions"><button type="button" className="outline-action" onClick={onClose}>Cancel</button><button type="button" className="primary-button" onClick={onConfirm}>Continue</button></div></div></div>;
}
