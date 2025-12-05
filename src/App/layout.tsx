import "./globals.css";

export const metadata = {
  title: "SquareUp",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0B0B0B]">
        {children}
      </body>
    </html>
  );
}
