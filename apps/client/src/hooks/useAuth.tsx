"use client";

import { useContext } from "react";
import { AuthContext } from "@/contexts/auth.context";

const useAuth = (): AuthContext => {
    const authContext = useContext(AuthContext);
    if (!authContext) throw new Error("AUTH CONTEXT UNDEFINED.");

    return authContext;
};

export default useAuth;
