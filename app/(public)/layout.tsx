export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The root layout already provides SessionProvider; nesting another one
  // here caused duplicate /api/auth/session requests on /signin.
  return children;
}
