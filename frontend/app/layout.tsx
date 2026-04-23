import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-void text-white">
        {children}
      </body>
    </html>
  );
}
