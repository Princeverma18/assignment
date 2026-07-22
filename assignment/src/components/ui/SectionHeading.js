export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
}) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignment} ${className}`}>
      <h2 className="max-w-2xl text-2xl font-bold leading-tight text-slate-900 md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm text-slate-600 sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
