import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, RotateCcw } from "lucide-react";
import useOrders from "../../hooks/useOrders";
import ReturnManagement from "../../components/orders/ReturnManagement";
import RefundModal from "../../components/orders/RefundModal";

const ReturnsPage = () => {
  const navigate = useNavigate();
  const { orders, reviewReturn } = useOrders();
  const [selectedRequest, setSelectedRequest] = useState(null);

  const requests = orders.flatMap((order) =>
    (order.returnRequests || []).map((request) => ({
      ...request,
      orderId: order.id,
      orderNumber: order.orderNumber || order.id,
      customerName: request.customerName || order.customerName,
      requestDate: request.requestDate || request.requestedAt || request.createdAt,
      refundAmount: request.refundAmount ?? order.total ?? 0,
      total: order.total ?? 0,
    }))
  );

  const handleApprove = (requestId) => {
    const request = requests.find((item) => item.id === requestId);
    if (!request) return;
    setSelectedRequest(request);
  };

  const handleConfirmRefund = ({ requestId, refundAmount }) => {
    if (!selectedRequest || selectedRequest.id !== requestId) return;

    if (refundAmount <= 0 || refundAmount > selectedRequest.total) {
      alert("Refund amount must be greater than zero and cannot exceed the order total.");
      return;
    }

    const success = reviewReturn(
      selectedRequest.orderId,
      requestId,
      "Approved",
      refundAmount
    );

    if (success) {
      alert("Return approved and refund recorded successfully.");
      setSelectedRequest(null);
    } else {
      alert("Could not process this refund.");
    }
  };

  const handleReject = (requestId) => {
    const request = requests.find((item) => item.id === requestId);
    if (!request) return;

    const success = reviewReturn(
      request.orderId,
      requestId,
      "Rejected",
      0
    );

    if (success) {
      alert("Return request rejected.");
    } else {
      alert("Could not reject this return request.");
    }
  };

  return (
    <div className="min-h-screen space-y-6 bg-[var(--background)] p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[var(--light-beige)] p-3">
            <RotateCcw size={24} className="text-[var(--primary)]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              Order Returns
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Review and manage customer return requests.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/orders")}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
        >
          <ArrowLeft size={18} />
          Back to Orders
        </button>
      </div>

      <ReturnManagement
        requests={requests}
        onApprove={handleApprove}
        onReject={handleReject}
      />

      <RefundModal
        key={selectedRequest?.id || "refund-modal"}
        isOpen={Boolean(selectedRequest)}
        request={selectedRequest}
        onConfirm={handleConfirmRefund}
        onClose={() => setSelectedRequest(null)}
      />
    </div>
  );
};

export default ReturnsPage;
