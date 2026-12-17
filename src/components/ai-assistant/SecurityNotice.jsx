import { ShieldCheck, LockKeyhole } from "lucide-react";

export default function SecurityNotice() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-[#E9D7B9] bg-[#F9EEDB] p-3">
      <span className="rounded-lg bg-[#E9D4AA] p-2 text-[#94641F]">
        <ShieldCheck size={20} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-[#49351F]">
          Your Boutique Data is Secure
        </p>

        <p className="mt-1 text-[11px] leading-4 text-[#806C54]">
          AI responses should use only authorized boutique data.
        </p>
      </div>

      <LockKeyhole size={15} className="text-[#A17B42]" />
    </div>
  );
}
