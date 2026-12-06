/** The public site is light-only, independent of the app's theme. */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen scroll-smooth bg-white text-[#0B1533] [color-scheme:light]"
    >
      {children}
    </div>
  );
}
