export default function AdminStatCard({
  label,
  value,
  icon: Icon,
  description,
}) {
  return (
    <div className="rounded-2xl border border-[#EAE5DE] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(40,32,22,0.05)]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[#8A8379]">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[#29251F]">
            {value ?? "—"}
          </p>
        </div>
        {Icon && (
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6F1EA] text-[#A37547]">
            <Icon size={19} />
          </div>
        )}
      </div>
      {description && (
        <p className="mt-3 text-xs text-[#A19A90]">{description}</p>
      )}
    </div>
  );
}