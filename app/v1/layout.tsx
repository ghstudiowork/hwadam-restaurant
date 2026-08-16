import LenisProvider from "@/components/v1/motion/LenisProvider";
import Nav from "@/components/v1/layout/Nav";

export default function V1Layout({ children }: LayoutProps<"/v1">) {
  return (
    <LenisProvider>
      <Nav />
      {children}
    </LenisProvider>
  );
}
