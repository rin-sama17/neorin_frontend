import "./styles/globals.css";
import localFont from "next/font/local";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "خوابینه | Luxury Bedding",
  description: "Premium luxury bedding store",
};

const vazirmatn = localFont({
  src: [
    {
      path: "./fonts/Vazirmatn-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Vazirmatn-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-vazirmatn",
});

export default function RootLayout({ children }) {
  return (
    <html lang="fa" className={vazirmatn.variable} dir="rtl">
      <head>
        <link rel="stylesheet" href="/font-awesome-7.2.0/css/all.css" />
      </head>
      <body className="bg-primary/5 font-[Vazirmatn] antialiased min-h-dvh">
        <CartProvider>
          {children}
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: {
                fontFamily: "Vazirmatn, sans-serif",
                direction: "rtl",
                borderRadius: "16px",
                padding: "12px 20px",
                fontSize: "14px",
              },
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
