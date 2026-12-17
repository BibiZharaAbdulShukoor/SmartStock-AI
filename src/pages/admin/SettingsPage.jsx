import { useEffect, useMemo, useState } from "react";
import SettingsHeader from "../../components/settings/SettingsHeader";
import SettingsTabs from "../../components/settings/SettingsTabs";
import SettingsLayout from "../../components/settings/SettingsLayout";
import GeneralSettings from "../../components/settings/GeneralSettings";
import StoreInformation from "../../components/settings/StoreInformation";
import AppearanceSettings from "../../components/settings/AppearanceSettings";
import NotificationSettings from "../../components/settings/NotificationSettings";
import SecuritySettings from "../../components/settings/SecuritySettings";
import BackupSettings from "../../components/settings/BackupSettings";
import { ThemeLanguage, SupportCard } from "../../components/settings/ThemeLanguage";
import ChangePasswordModal from "../../components/settings/ChangePasswordModal";
import EditStoreModal from "../../components/settings/EditStoreModal";
import BackupConfirmModal from "../../components/settings/BackupConfirmModal";
import MaintenanceConfirmModal from "../../components/settings/MaintenanceConfirmModal";
import { loadSettings, saveSettings } from "../../components/settings/settingsStorage";
import "./Settings.css";

const initial = {
  general:{siteName:"SmartStock AI",siteTagline:"Dress Boutique Management",currency:"USD ($)",timezone:"Asia/Kabul (UTC+4:30)",dateFormat:"MMM DD, YYYY",autoLogout:"30 Minutes"},
  hours:Object.fromEntries(["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(d=>[d,{enabled:true,open:"09:00 AM",close:"09:00 PM"}])),
  features:{onlineBooking:true,rentalService:true,aiAssistant:true,wishlist:false,newsletter:true,loyaltyProgram:true},
  payment:{creditCard:true,bankTransfer:true,cash:true,onlinePayment:false,standardDelivery:true,expressDelivery:true,storePickup:false},
  store:{storeName:"SmartStock AI",email:"info@smartstock.com",phone:"+93 70 123 4567",address:"Kabul, Afghanistan",website:"",description:"Dress boutique management and rental services.",logoName:"",logoUrl:""},
  notifications:{orderUpdates:true,rentalReminders:true,lowStockAlerts:true,customerMessages:true,systemAnnouncements:false},
  security:{twoFactor:false,loginHistory:true,timeout:"30 Minutes",showSessions:false},
  backup:{schedule:"Weekly",lastBackup:"Dec 05, 2026 · 10:30 AM"},
  theme:"light",language:"English"
};

export default function SettingsPage() {
  const [data,setData]=useState(()=>loadSettings(initial));
  const [savedData,setSavedData]=useState(data);
  const [activeTab,setActiveTab]=useState("general");
  const [saving,setSaving]=useState(false);
  const [saved,setSaved]=useState(false);
  const [modal,setModal]=useState(null);
  const [toast,setToast]=useState("");
  const hasChanges=useMemo(()=>JSON.stringify(data)!==JSON.stringify(savedData),[data,savedData]);
  useEffect(()=>{ if(data.theme==="dark") document.documentElement.setAttribute("data-theme","dark"); else document.documentElement.setAttribute("data-theme","light"); },[data.theme]);
  const update=(key,value)=>{setData(prev=>({...prev,[key]:value}));setSaved(false);};
  const save=()=>{setSaving(true);setTimeout(()=>{
    const ok=saveSettings(data);
    if(ok){setSavedData(data);setSaved(true);setToast("Settings saved successfully.");}
    else{setToast("Could not save: browser storage is full. Try a smaller logo.");}
    setSaving(false);setTimeout(()=>setToast(""),3000);
  },650);};
  // Ask before closing or refreshing the tab if there are unsaved changes
  useEffect(()=>{
    if(!hasChanges) return;
    const warn=e=>{e.preventDefault();e.returnValue="";};
    window.addEventListener("beforeunload",warn);
    return ()=>window.removeEventListener("beforeunload",warn);
  },[hasChanges]);
  const confirmAction=()=>{const action=modal?.action;setModal(null);setToast(`${action} completed in preview mode.`);setTimeout(()=>setToast(""),3000);};
  const side=<><StoreInformation compact value={data.store} onChange={v=>update("store",v)} onEdit={()=>setModal({type:"editStore"})}/><ThemeLanguage theme={data.theme} onThemeChange={v=>update("theme",v)} language={data.language} onLanguageChange={v=>update("language",v)}/><SupportCard/></>;
  return <div className="settings-page">
    <SettingsHeader hasChanges={hasChanges} saving={saving} saved={saved} onSave={save}/>
    <SettingsTabs activeTab={activeTab} onChange={setActiveTab}/>
    <SettingsLayout aside={activeTab==="general" ? side : <><ThemeLanguage theme={data.theme} onThemeChange={v=>update("theme",v)} language={data.language} onLanguageChange={v=>update("language",v)}/><SupportCard/></>}>
      {activeTab==="general" && <GeneralSettings general={data.general} onGeneralChange={v=>update("general",v)} hours={data.hours} onHoursChange={v=>update("hours",v)} features={data.features} onFeaturesChange={v=>update("features",v)} payment={data.payment} onPaymentChange={v=>update("payment",v)} onMaintenance={action=>setModal({type:"maintenance",action})}/>}
      {activeTab==="store" && <StoreInformation value={data.store} onChange={v=>update("store",v)} onEdit={()=>setModal({type:"editStore"})}/>}
      {activeTab==="appearance" && <AppearanceSettings theme={data.theme} onThemeChange={v=>update("theme",v)} language={data.language} onLanguageChange={v=>update("language",v)}/>}
      {activeTab==="notifications" && <NotificationSettings value={data.notifications} onChange={v=>update("notifications",v)}/>}
      {activeTab==="security" && <SecuritySettings value={data.security} onChange={v=>update("security",v)} onChangePassword={()=>setModal({type:"password"})}/>}
      {activeTab==="backup" && <BackupSettings value={data.backup} onChange={v=>update("backup",v)} onBackup={action=>setModal({type:"backup",action})}/>}
    </SettingsLayout>
    {toast && <div className="settings-toast" role="status">{toast}</div>}
    {modal?.type==="password" && <ChangePasswordModal onClose={()=>setModal(null)} onSubmit={()=>{setModal(null);setToast("Password form submitted in preview mode.");setTimeout(()=>setToast(""),3000);}}/>}
    {modal?.type==="editStore" && <EditStoreModal value={data.store} onClose={()=>setModal(null)} onSave={v=>{update("store",v);setModal(null);setToast("Store information updated. Click Save All Changes to keep it.");setTimeout(()=>setToast(""),3000);}}/>}
    {modal?.type==="backup" && <BackupConfirmModal action={modal.action} onClose={()=>setModal(null)} onConfirm={confirmAction}/>}
    {modal?.type==="maintenance" && <MaintenanceConfirmModal action={modal.action} onClose={()=>setModal(null)} onConfirm={confirmAction}/>}
  </div>;
}
