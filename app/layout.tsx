import { title } from "process";
import "./globals.css";

export const metadata = {
  title: "Collage Information",
  description: "Collage Information Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}