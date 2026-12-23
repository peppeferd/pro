import { Metadata } from "next";
import React from "react";
export const metadata: Metadata = {
  title: "Giuseppe Ferlazzo | Digital Business Movement",
  description: "Giuseppe Ferlazzo | Digital Business Movement",
};

const layout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};
export default layout;
