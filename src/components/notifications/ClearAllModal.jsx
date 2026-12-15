import ConfirmModal from "./ConfirmModal";
export default function ClearAllModal(props){return <ConfirmModal {...props} title={props.title||"Clear all notifications?"} message={props.message||"All notifications will be removed from the current session."} confirmText={props.confirmText||"Clear all"}/>}
