/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

interface BtnInterface {
  btnText: string;
  onClick: any;
  loading: boolean;
  disabled: boolean;
}

const CommonButton = ({
  btnText,
  onClick,
  loading,
  disabled,
}: BtnInterface) => {
  return (
    <button onClick={onClick} disabled={disabled}>
      {btnText}
      {loading && <span className="ml-3 spinner spinner-white" />}
    </button>
  );
};

export default CommonButton;
