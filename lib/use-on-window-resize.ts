"use client";

import * as React from "react";

// adapted from Tremor Raw useOnWindowResize (Apache-2.0)
export const useOnWindowResize = (handler: () => void) => {
  React.useEffect(() => {
    handler();
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [handler]);
};
