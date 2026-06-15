export type User = {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
}

export type BoardAccessRole = "OWNER" | "EDITOR" | "VIEWER";

export type AuthContext = {
    isLoading: boolean;
    user: User | null;
    refreshAuth: () => Promise<void>;
    signOut: () => Promise<void>;
}
