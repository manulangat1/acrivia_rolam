import { Button } from "@mui/material";
import React from "react";

interface ReusableButtonProps {
  onClick?: any;
}
const ReusableButton = (props: ReusableButtonProps) => {
  const { onClick } = props;
  return (
    <section>
      <Button onClick={onClick}> </Button>
    </section>
  );
};

export default ReusableButton;
