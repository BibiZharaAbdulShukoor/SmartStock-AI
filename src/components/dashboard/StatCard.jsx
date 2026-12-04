function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
  iconBg,
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${iconBg} ${iconColor}`}>
          <Icon size={23} />
        </div>
      </div>

      <h3 className="mt-5 text-3xl font-bold text-[#111827]">{value}</h3>

      <p className="mt-1 text-sm font-semibold text-gray-700">{title}</p>

      <p className="mt-1 text-xs text-gray-400">{description}</p>
    </div>
  );
}

export default StatCard;
