import LegalHeader from "@/components/LegalHeader";

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LegalHeader title="Support" />

      {children}
    </>
  );
}
