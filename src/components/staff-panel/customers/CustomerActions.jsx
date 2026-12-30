import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Eye, Pencil, MoreHorizontal } from "lucide-react";

export default function CustomerActions({
  customer, onView, onEdit, onMore, isMoreOpen = false,
  onCopyPhone, onViewOrders, onCloseMore
}) {
  const trigger = useRef(null);
  const menu = useRef(null);
  const [position, setPosition] = useState(null);

  useEffect(() => {
    if (!isMoreOpen) return;

    const update = () => {
      if (!trigger.current) return;
      const r = trigger.current.getBoundingClientRect();
      const height = menu.current?.offsetHeight || 130;
      setPosition({
        left: Math.max(8, Math.min(r.right - 192, window.innerWidth - 200)),
        top: r.bottom + height + 6 <= window.innerHeight
          ? r.bottom + 6
          : Math.max(8, r.top - height - 6)
      });
    };

    const outside = (e) => {
      if (!trigger.current?.contains(e.target) && !menu.current?.contains(e.target)) {
        onCloseMore?.();
      }
    };

    const key = (e) => {
      if (e.key === "Escape") onCloseMore?.();
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [isMoreOpen, onCloseMore]);

  const item = "block w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-[#465742] hover:bg-[#e9ede5]";

  return (
    <div className="flex items-center gap-1">
      <button type="button" title="View customer"
        onClick={() => onView?.(customer)}
        className="rounded-lg p-2 text-[#5f6f5c] hover:bg-[#e9ede5]">
        <Eye size={17} />
      </button>

      <button type="button" title="Edit customer"
        onClick={() => onEdit?.(customer)}
        className="rounded-lg p-2 text-[#5f6f5c] hover:bg-[#e9ede5]">
        <Pencil size={17} />
      </button>

      <button ref={trigger} type="button" title="More actions"
        aria-expanded={isMoreOpen}
        onClick={() => onMore?.(customer)}
        className="rounded-lg p-2 text-[#5f6f5c] hover:bg-[#e9ede5]">
        <MoreHorizontal size={18} />
      </button>

      {isMoreOpen && position && createPortal(
        <div ref={menu}
          style={{ position: "fixed", ...position }}
          className="z-[9999] w-48 rounded-xl border border-[#d9ded5] bg-white p-1.5 shadow-xl">
          <a className={item}
            href={customer.phone ? `tel:${customer.phone}` : undefined}
            onClick={() => onCloseMore?.()}>
            Call Customer
          </a>
          <button type="button" className={item}
            onClick={() => {
              onCopyPhone?.(customer);
              onCloseMore?.();
            }}>
            Copy Phone
          </button>
          <button type="button" className={item}
            onClick={() => {
              onViewOrders?.(customer);
              onCloseMore?.();
            }}>
            View Orders & Rentals
          </button>
        </div>, document.body
      )}
    </div>
  );
}
