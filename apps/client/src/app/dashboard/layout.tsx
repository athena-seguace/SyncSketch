"use client";

import LoadingPage from "@/components/loadingPage";
import useAuth from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const { user, isLoading } = useAuth();

    useEffect(() => {
        if (!user) {
            router.replace("/auth/sign-in");
        }
    }, [user]);

    if (isLoading) {
        return <LoadingPage />;
    }

    if (!user) {
        return null;
    }

    return children;
};

export default DashboardLayout;
