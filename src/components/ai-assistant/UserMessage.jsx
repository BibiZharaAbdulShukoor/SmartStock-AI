export default function UserMessage({ text, time = "Just now" }) {
  return (
    <div className="flex justify-end gap-3">
      <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-[#F5DDAF] to-[#EBCB8D] px-4 py-3 text-sm leading-6 text-[#392719] shadow-sm">
        <p className="whitespace-pre-wrap">{text}</p>

        <span className="mt-1 block text-right text-[10px] text-[#8B6738]">
          {time}
        </span>
      </div>

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#E8D4B7] text-xs font-bold text-[#76502B] shadow">
        AD
      </div>
    </div>
  );
}
