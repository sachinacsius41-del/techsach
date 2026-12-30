
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div className={`mb-5 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
          <span className={`h-px w-8 ${light ? "bg-blue-400" : "bg-blue-600"}`} />
          <span className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-blue-300" : "text-blue-600"}`}>
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className={`font-[Space_Grotesk] text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-[#101827]"}`}>
        {title}
      </h2>

      {description && (
        <p className={`mt-5 max-w-2xl text-base leading-8 sm:text-lg ${light ? "text-slate-300" : "text-slate-500"} ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
