import ConfirmModal from "./ConfirmModal";
export default function DeleteNotificationModal(props){return <ConfirmModal {...props} title={props.title||"Delete notification?"} message={props.message||"This notification will be removed from the current session."} confirmText={props.confirmText||"Delete"}/>}
