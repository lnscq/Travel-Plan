import React from "react";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  value: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  value,
  className = "",
  ...props
}) => {
  return (
    <label className={`checkbox-item ${className}`}>
      <input
        type="checkbox"
        value={value}
        className="rounded text-blue-600 focus:ring-blue-500"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
};

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  value: string;
}

export const Radio: React.FC<RadioProps> = ({
  label,
  value,
  className = "",
  ...props
}) => {
  return (
    <label className={`radio-item ${className}`}>
      <input
        type="radio"
        value={value}
        className="text-blue-600 focus:ring-blue-500"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
};