interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  className?: string;
  type?: "button" | "submit";
}

const variants = {
  primary:
    "bg-wine text-light hover:bg-wine-light",
  secondary:
    "bg-gold text-navy hover:bg-gold-light",
  outline:
    "border border-section-text/30 text-section-text hover:border-section-text hover:bg-section-text/5",
};

export function Button({
  children,
  variant = "primary",
  href,
  className = "",
  type = "button",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center px-6 py-3 text-sm font-medium tracking-wider uppercase transition-colors duration-300 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
