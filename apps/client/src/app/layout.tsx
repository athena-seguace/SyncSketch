import { AuthProvider } from "@/contexts/auth.context";
import { Toaster } from "@/components/ui/sonner";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

const fontInter = Inter({
    subsets: ["latin"],
    weight: ["200", "300", "400", "500", "600", "700", "800"],
    variable: "--font-inter",
});

interface RootLayoutProps {
    children: React.ReactNode;
}

const RootLayout = (props: RootLayoutProps) => {
    return (
        <html lang="en" className={`${fontInter.variable} h-full antialiased`}>
            <body className="min-h-full">
                <AuthProvider>{props.children}</AuthProvider>
                <Toaster />
            </body>
        </html>
    );
};

export default RootLayout;
