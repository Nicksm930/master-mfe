import React, { Suspense } from "react";
import type { DSButtonProps } from "design_system/types";

const Button = React.lazy(() => import("design_system/Button"));

export default function App() {
  const handleClick: DSButtonProps["onClick"] = () => {
    alert("Remote DS Button clicked!");
  };

  return (
    <Suspense fallback={<div>Loading Button...</div>}>
      <Button tone="primary" color="blue" onClick={handleClick}>
        Remote Button
      </Button>
    </Suspense>
  );
}
