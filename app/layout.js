import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";

export const metadata = {
  title: "M. Alif Rinaldi | Application security and web development",
  description: "Computer Science student at BINUS University looking for application security or penetration testing internships from February 2027."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
