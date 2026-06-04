"use client";

import { useState } from "react";
import useAuth from "@/hooks/useAuth";
import axiosInstance, { APIError } from "@/lib/api";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";

const SignInPage = () => {
    const { refreshAuth } = useAuth();

    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await axiosInstance.post("/auth/sign-in", {
                email,
                password,
            });

            refreshAuth();
        } catch (error) {
            if (error instanceof APIError) {
                switch (error.status) {
                    case 400:
                        toast.error(
                            error.message +
                                "\n" +
                                error.data.issues?.join("\n"),
                            {
                                position: "top-center",
                            },
                        );
                        return;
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
            setEmail("");
            setPassword("");
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm">
                <Card>
                    <CardHeader>
                        <CardTitle>Sign-in to your account</CardTitle>
                        <CardDescription>
                            Enter your email below to login to your account
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={handleSubmit}>
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor="email">
                                        Email
                                    </FieldLabel>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="user@example.com"
                                        value={email}
                                        autoComplete="email"
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        required
                                    />
                                </Field>

                                <Field>
                                    <div className="flex items-center">
                                        <FieldLabel htmlFor="password">
                                            Password
                                        </FieldLabel>

                                        <a
                                            href="/dashboard/change-password"
                                            className="ml-auto inline-block text-xs underline-offset-4 hover:underline"
                                        >
                                            Forgot your password?
                                        </a>
                                    </div>

                                    <Input
                                        id="password"
                                        type="password"
                                        value={password}
                                        autoComplete="current-password"
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        required
                                    />
                                </Field>

                                <Field>
                                    <Button type="submit" disabled={isLoading}>
                                        {isLoading ? "Signing in..." : "Login"}
                                    </Button>

                                    <FieldDescription className="text-center">
                                        Don&apos;t have an account?{" "}
                                        <a href="/auth/sign-up">Sign up</a>
                                    </FieldDescription>
                                </Field>
                            </FieldGroup>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default SignInPage;
