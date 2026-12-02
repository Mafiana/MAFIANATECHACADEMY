import "./globals.css";
import "./upgrades.css";
import RevealObserver from "../components/RevealObserver";
import ScrollTop from "../components/ScrollTop";
import SmoothScroll from "../components/SmoothScroll";

export const metadata = {
  title: "MAF Tech Academy | Computer, Data, Design and Web Development",
  description:
    "Learn computer basics, data analytics, graphic design and web development in class or online. Pay in installments and get a certificate.",
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=DM+Sans:wght@400;500;700&display=swap"
        />
      </head>
      <body>
        <SmoothScroll>
          {children}
          <RevealObserver />
          <ScrollTop />
        </SmoothScroll>
      </body>
    </html>
  );
}