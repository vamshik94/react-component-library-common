import React from "react";
import { Button } from "primereact/button";
import "./ButtonPrime.css";

export interface ButtonPrimeProps {
  label: string;
  onClick?: () => void;
  isRound?: boolean;
  isDisabled: boolean;
}

const ButtonPrime: React.FC<ButtonPrimeProps> = ({
  label,
  onClick,
  isRound = false,
  isDisabled = false,
  ...rest
}) => {
  return (
    <PrimeReactProvider>
      <Button
        onClick={onClick}
        label={label}
        rounded={isRound}
        disabled={isDisabled}
        {...rest}
      />
    </PrimeReactProvider>
  );
};

export default ButtonPrime;
