import { Metadata } from "next";
import React from "react";
export const metadata: Metadata = {
  title: "Giuseppe Ferlazzo | Contact",
  description: "Giuseppe Ferlazzo | Contact",
};

const layout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};
export default layout;
