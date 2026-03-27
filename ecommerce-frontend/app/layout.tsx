import { title } from "process";
import "./globals.css";

export const metadata = {
    title: "Ecommerce Store",
    description: "Online Store"
};

export default function RootLayout({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body suppressHydrationWarning>
              {children}
            </body>
        </html>
    );
}