import { Palette } from "lucide-react";
export default function AppearanceSettings({ theme, onThemeChange, language, onLanguageChange }) {
  return <section className="card settings-card settings-tab-panel"><div className="settings-card-heading"><Palette size={21}/><div><h3>Appearance Settings</h3><p>Customize how SmartStock AI looks across your dashboard.</p></div></div>
    <div className="appearance-panel"><h4 className="settings-subheading">Choose a Theme</h4><div className="theme-choices large">{["light","dark","auto"].map(t=><button type="button" key={t} className={theme===t?"selected":""} onClick={()=>onThemeChange(t)}><span className={`theme-swatch ${t}`}/><small>{t[0].toUpperCase()+t.slice(1)}</small></button>)}</div>
    <h4 className="settings-subheading">Language</h4><select className="settings-wide-select" value={language} onChange={e=>onLanguageChange(e.target.value)}><option>English</option><option>فارسی</option><option>دری</option></select></div>
  </section>;
}
