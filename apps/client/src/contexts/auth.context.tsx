"use client";

import React, { createContext, useState, useEffect } from "react";
import type { User, AuthContext } from "@/types/index";
import { toast } from "sonner";
import axiosInstance, { APIError } from "@/lib/api";
import { useRouter } from "next/navigation";

const AuthContext = createContext<AuthContext>({
    isLoading: false,
    user: null,
    refreshAuth: async () => {},
    signOut: async () => {},
});

interface AuthContextProviderProps {
    children: React.ReactNode;
}

const AuthProvider = (props: AuthContextProviderProps) => {
    const router = useRouter();

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        refreshAuth();
    }, []);

    const signOut = async () => {
        setIsLoading(true);

        try {
            await axiosInstance.post("/auth/sign-out");

            setUser(null);
            localStorage.removeItem("userData");
            router.push("/auth/sign-in");
        } catch (error) {
            if (error instanceof APIError) {
                switch (error.status) {
                    case 401:
                        toast.error(error.message, {
                            position: "top-center",
                        });
                }
            } else {
                toast.error(`An error occurred.`);
            }
        } finally {
            setIsLoading(false);
        }
    };

    const refreshAuth = async () => {
        setIsLoading(() => true);

        try {
            const res = await axiosInstance.get("/auth/me");

            const user = res.data as unknown as User;
            user.createdAt = new Date(user.createdAt);

            localStorage.setItem("userData", JSON.stringify(user));
            setUser(user);
        } catch (error) {
            setUser(null);
            localStorage.removeItem("userData");

            if (error instanceof APIError) {
                switch (error.status) {
                    case 401:
                    case 404:
                        toast.error(error.message, {
                            position: "top-center",
                        });
                }
            } else {
                toast.error(`An error occurred.`);
            }
        } finally {
            setIsLoading(() => false);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                isLoading,
                user,
                refreshAuth,
                signOut,
            }}
        >
            {props.children}
        </AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider };
