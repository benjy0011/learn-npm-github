import React from "react";

export type SimpleButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: "small" | "medium" | "large";
  // you can add more props (color, type, etc.)
};

const sizeStyles = {
  small: { fontSize: "12px", padding: "4px 8px" },
  medium: { fontSize: "16px", padding: "6px 12px" },
  large: { fontSize: "20px", padding: "8px 16px" },
};

export const SimpleButton: React.FC<SimpleButtonProps> = ({
  size = "medium",
  children,
  ...rest
}) => {
  const style = {
    ...sizeStyles[size],
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  };

  return (
    <button style={style} {...rest}>
      {children}
    </button>
  );
};
