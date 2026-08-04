import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Sagar Cash & Carry | Premium B2B Wholesale Supermarket Adilabad",
  description: "Sagar Cash & Carry is the leading B2B wholesale supermarket chain in Adilabad, Telangana. Best Quality. Lowest Wholesale Prices. Massive Stock for Kirana stores, supermarkets, hotels, hostels, cafes, and offices.",
  keywords: [
    "wholesale supermarket",
    "Sagar Cash & Carry",
    "Adilabad wholesale",
    "B2B wholesale grocery",
    "Kirana store supplier",
    "bulk purchasing Adilabad",
    "wholesale price grocery"
  ],
  openGraph: {
    title: "Sagar Cash & Carry | Premium B2B Wholesale Supermarket",
    description: "Premium quality products at unbeatable wholesale prices. Serving Kirana stores, hotels, hostels, and supermarkets in Adilabad.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
