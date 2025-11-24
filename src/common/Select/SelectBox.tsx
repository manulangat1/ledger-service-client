import React from "react";
interface Option {
  id: number;
  label?: string;
  value: string | number;
}

interface SelectBoxProps {
  name: string;
  options: Option[];
  //   options: any;
  setValue?: any | null;
  type?: string | null;
  defaultValue?: any | null;
  disabled?: boolean;
  styles?: React.CSSProperties;
  originalFormat?: boolean;
  width?: string;
  errorMessage?: string;
  fieldTouched?: boolean;
  dropdownLabel?: string;
}
const SelectBox: React.FC<SelectBoxProps> = ({
  name,
  options,
  setValue = null,
  type = null,
  defaultValue = null,
  disabled = false,
  styles,
  originalFormat = false,
  width = "190px",
  errorMessage,
  fieldTouched,
  dropdownLabel,
}) => {
  const defaultStyle = {
    border: "1px solid #0071CE",
    color: "#0071CE",
    background: "#FFFFFF",
    maxWidth: width,
    width: width,
    height: "45px",
    borderRadius: "10px",
    padding: "20px, 148px, 20px, 135px",
    fontWeight: 500,
  };
  return (
    <div style={{ width, ...styles }}>
      {dropdownLabel && <label htmlFor={name}>{dropdownLabel}</label>}
      <select
        className="btn btn-light-primary"
        onChange={(e) =>
          setValue(
            e.target.value,
            type,
            e.target.options[e.target.selectedIndex].getAttribute("data-id")
            // originalFormat ? e.target.value : e.target.value.toUpperCase(),
            // type,
            // e.target.options[e.target.selectedIndex].getAttribute("data-id")
          )
        }
        defaultValue={defaultValue}
        disabled={disabled}
        style={styles ? styles : defaultStyle}
      >
        {dropdownLabel || name ? (
          <option value=""> {dropdownLabel || name}</option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {originalFormat ? option.value : option.label}
          </option>
        ))}
      </select>
      {fieldTouched && errorMessage && (
        <div style={{ color: "red", fontSize: "12px" }}>{errorMessage}</div>
      )}
    </div>
  );
};

export default SelectBox;
