import { Settings as SettingsIcon, Save, LoaderCircle, CheckCircle2 } from "lucide-react";

export default function SettingsHeader({ hasChanges, saving, onSave, saved }) {
  return (
    <div className="settings-header">
      <div className="settings-title-row">
        <div className="settings-title-icon"><SettingsIcon size={30} /></div>
        <div>
          <h1>Settings</h1>
          <p>Customize your boutique settings and preferences.</p>
        </div>
        <button className="primary-button settings-save-button" type="button" disabled={!hasChanges || saving} onClick={onSave}>
          {saving ? <LoaderCircle className="spin" size={17} /> : saved ? <CheckCircle2 size={17} /> : <Save size={17} />}
          {saving ? "Saving..." : saved ? "Saved" : "Save All Changes"}
        </button>
      </div>
    </div>
  );
}
