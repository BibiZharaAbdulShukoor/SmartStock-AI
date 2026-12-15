export default function SaveSettingsButton({ hasChanges, saving, onSave }) {
  return <button type="button" className="primary-button" disabled={!hasChanges || saving} onClick={onSave}>{saving ? "Saving..." : "Save Changes"}</button>;
}
