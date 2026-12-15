import { Sparkles } from "lucide-react";

import StockAlert from "./StockAlert";
import SalesInsight from "./SalesInsight";
import OrderSummary from "./OrderSummary";
import QuickActions from "./QuickActions";
import AIRecommendations from "./AIRecommendations";
import SecurityNotice from "./SecurityNotice";

export default function AIInsights({
  onInventory,
  onReports,
  onOrders,
  onAsk,
}) {
  return (
    <aside className="space-y-3">
      <div className="flex items-center gap-2 px-1 pb-1">
        <Sparkles size={21} className="text-[var(--primary)]" />
        <h2 className="text-xl font-bold text-[var(--heading)]">AI Insights</h2>
      </div>
      <StockAlert onClick={onInventory} />
      <SalesInsight onClick={onReports} />
      <OrderSummary onClick={onOrders} />
      <QuickActions onAsk={onAsk} />
      <AIRecommendations />
      <SecurityNotice />
    </aside>
  );
}
