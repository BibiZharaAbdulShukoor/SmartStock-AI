import { Palette, Headphones, Globe } from "lucide-react";

export function ThemeLanguage({ theme, onThemeChange, language, onLanguageChange }) {
  return <section className="card settings-card side-settings-card">
    <div className="settings-card-heading"><Palette size={20}/><div><h3>Theme & Language</h3></div></div>
    <h4 className="settings-subheading">Theme</h4>
    <div className="theme-choices">{["light","dark","auto"].map(t=><button type="button" key={t} className={theme===t?"selected":""} onClick={()=>onThemeChange(t)}><span className={`theme-swatch ${t}`}/><small>{t[0].toUpperCase()+t.slice(1)}</small></button>)}</div>
    <h4 className="settings-subheading language-heading">Language</h4>
    <label className="language-select"><Globe size={17}/><select value={language} onChange={e=>onLanguageChange(e.target.value)}><option>English</option><option>فارسی</option><option>دری</option></select></label>
  </section>;
}
export function SupportCard() {
  return <section className="card settings-card support-card"><div className="settings-card-heading"><Headphones size={21}/><div><h3>Need Help?</h3><p>Contact our support team<br/>for assistance.</p></div></div><a className="primary-button support-link" href="mailto:support@smartstock.ai">✉ Contact Support</a></section>;
}
