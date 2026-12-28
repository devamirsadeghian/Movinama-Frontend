import type { Metadata } from "next";
import Providers from "@/components/Providers";
import RTLCacheProvider from "@/components/rtl-cache-provider";
import "@/styles/globals.css";

export const metadata: Metadata = {
    title: {
        default: "MOVINAMA",
        template: "MOVINAMA | %s",
    },
    description: "وب‌سایت من",
};

export default function RootLayout({children,}: { children: React.ReactNode; }) {
    return (
        <html lang="fa" dir="rtl">
            <body className="min-h-screen font-sans antialiased">
                <RTLCacheProvider>
                    <Providers>
                        {children}
                    </Providers>
                </RTLCacheProvider>
            </body>
        </html>
    );
}
