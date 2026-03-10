export const metadata = {
  title: "Memory Lost",
  description: "Dark Loop RPG"
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
