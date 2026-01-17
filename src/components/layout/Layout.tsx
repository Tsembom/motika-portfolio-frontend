import { type ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ScrollIndicator } from "../ui/ScrollIndicator";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <ScrollIndicator />
      <Header />
      <main className="pt-20">{children}</main>
      <Footer />
    </div>
  );
};
