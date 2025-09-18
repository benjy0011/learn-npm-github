"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimpleButton = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const sizeStyles = {
    small: { fontSize: "12px", padding: "4px 8px" },
    medium: { fontSize: "16px", padding: "6px 12px" },
    large: { fontSize: "20px", padding: "8px 16px" },
};
const SimpleButton = ({ size = "medium", children, ...rest }) => {
    const style = {
        ...sizeStyles[size],
        border: "none",
        borderRadius: 4,
        cursor: "pointer",
    };
    return ((0, jsx_runtime_1.jsx)("button", { style: style, ...rest, children: children }));
};
exports.SimpleButton = SimpleButton;
