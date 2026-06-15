"use client";

import LoadingPage from "@/components/loadingPage";
import useAuth from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const { user, isLoading } = useAuth();

    useEffect(() => {
        if (!isLoading && user) {
            router.replace("/dashboard");
        }
    }, [isLoading, user, router]);

    if (isLoading) {
        return <LoadingPage />;
    }

    if (user) {
        return null;
    }

    return children;
};

export default AuthLayout;
