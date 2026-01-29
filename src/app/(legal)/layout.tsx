import { Footer } from "@/components";

export default function PolicyLayout({
 children
}: {
 children: React.ReactNode;
}) {
  return (
    <div>
      {children}
      <Footer />
    </div>
  );
}