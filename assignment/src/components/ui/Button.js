import { ArrowRight } from "lucide-react";

const variants = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-600/20",
  inverse: "bg-white text-blue-600 hover:bg-blue-50",
  outline:
    "border border-slate-300 text-slate-700 hover:border-blue-300 hover:text-blue-600",
};

export default function Button({
  href,
  children,
  variant = "primary",
  withIcon = false,
  className = "",
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-150 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
        {withIcon && <ArrowRight className="size-4" />}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
      {withIcon && <ArrowRight className="size-4" />}
    </button>
  );
}
