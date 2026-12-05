import "./globals.css";
import StoreProvider from "./StoreProvider";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: { default: "Cine-Stream", template: "%s | Cine-Stream" },
  description: "Discover popular movies – Next.js 15 + Redux Toolkit",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <StoreProvider>
          <Navbar />
          <main className="container">{children}</main>
        </StoreProvider>
      </body>
    </html>
  );
}
