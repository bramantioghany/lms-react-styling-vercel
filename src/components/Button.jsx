const variants = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700",

  outline:
    "border border-brand-600 text-brand-600 hover:bg-brand-50",

  ghost:
    "text-slate-600 hover:bg-slate-100",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5",
  lg: "px-6 py-3 text-lg",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  ...props
}) {
  const styles = `
    rounded-lg
    font-medium
    transition
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.md}
    ${className}
  `;

  if (href) {
    return (
      <a
        href={href}
        className={styles}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={`${styles} disabled:cursor-not-allowed disabled:opacity-50`}
      {...props}
    >
      {children}
    </button>
  );
}