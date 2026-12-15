import { Store, Camera, Pencil } from "lucide-react";

// Round logo: shows the uploaded picture, or the letter "S" if there is none yet
function LogoMark({ url }) {
  return (
    <div className="store-logo-mark">
      {url ? <img src={url} alt="Store logo" /> : "S"}
    </div>
  );
}

export default function StoreInformation({ value, onChange, onEdit, compact = false }) {
  // Called when the user picks a picture with the camera button
  const handleLogo = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (value.logoUrl && value.logoUrl.startsWith("blob:")) URL.revokeObjectURL(value.logoUrl);
    onChange({ ...value, logoName: file.name, logoUrl: URL.createObjectURL(file) });
    e.target.value = "";
  };

  // Small version for the right-side column (General tab)
  if (compact) {
    const summary = [
      ["Store Name", value.storeName],
      ["Email", value.email],
      ["Phone", value.phone],
      ["Address", value.address],
    ];
    return (
      <section className="card settings-card store-info-compact">
        <div className="settings-card-heading">
          <Store size={21} />
          <div>
            <h3>Store Information</h3>
            <p>Your boutique details.</p>
          </div>
        </div>

        <div className="store-logo-wrap">
          <LogoMark url={value.logoUrl} />
          <label className="store-logo-badge" aria-label="Change store logo">
            <Camera size={14} />
            <input type="file" accept="image/*" onChange={handleLogo} />
          </label>
        </div>

        <dl className="store-summary-list">
          {summary.map(([label, text]) => (
            <div className="store-summary-row" key={label}>
              <dt>{label}</dt>
              <dd title={text || ""}>{text || "—"}</dd>
            </div>
          ))}
        </dl>

        <button type="button" className="outline-action" onClick={onEdit}>
          <Pencil size={15} /> Edit Store Info
        </button>
      </section>
    );
  }

  // Full version for the "Store Info" tab
  const rows = [["storeName","Store Name"],["email","Email"],["phone","Phone"],["address","Address"],["website","Website"]];
  return <section className="card settings-card store-info-full">
    <div className="settings-card-heading"><Store size={21}/><div><h3>Store Information</h3><p>Manage your boutique details and public contact information.</p></div></div>
    <div className="store-info-layout">
      <div className="store-logo-preview">
        <LogoMark url={value.logoUrl} />
        <label className="logo-upload"><Camera size={15}/><input type="file" accept="image/*" onChange={handleLogo}/></label>
        <span>{value.logoName || "Store Logo"}</span>
      </div>
      <div className="store-info-fields">{rows.map(([key,label])=><label className="settings-field" key={key}><span>{label}</span><input value={value[key] || ""} onChange={e => onChange({ ...value,[key]:e.target.value })}/></label>)}
        <label className="settings-field store-description"><span>Description</span><textarea rows="4" value={value.description || ""} onChange={e => onChange({ ...value,description:e.target.value })}/></label>
      </div>
    </div>
    <button type="button" className="outline-action" onClick={onEdit}><Pencil size={15}/> Edit Store Info</button>
  </section>;
}
