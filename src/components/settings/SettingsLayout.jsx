export default function SettingsLayout({ children, aside }) {
  return <div className="settings-content-grid"><main className="settings-main-content">{children}</main>{aside && <aside className="settings-aside">{aside}</aside>}</div>;
}
