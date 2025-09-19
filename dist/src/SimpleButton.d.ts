import React from "react";
export type SimpleButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    size?: "small" | "medium" | "large";
};
export declare const SimpleButton: React.FC<SimpleButtonProps>;
