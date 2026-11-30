import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata = {
  title: "FLL Robot Game Analyzer"
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body className={montserrat.className}>
        <h1 style={{
          color: "navy"
        }}>FLL BIOGLOW Robot Game Analyzer</h1>
        {children}
      </body>
    </html>
  );
}