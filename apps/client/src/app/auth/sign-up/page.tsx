"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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

const SignupPage = () => {
    const router = useRouter();

    const [isLoading, setIsLoading] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [formError, setFormError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormError(null);
        setIsLoading(true);

        try {
            await axiosInstance.post("/auth/sign-up", {
                name,
                email,
                password,
            });

            toast.success("Your account created.");
            router.push("/auth/sign-in");
        } catch (error) {
            if (error instanceof APIError) {
                switch (error.status) {
                    case 400:
                        setFormError(
                            [error.message, ...error.data.issues].join("\n"),
                        );
                    case 409:
                        setFormError(error.message);
                }
            } else {
                setFormError("An error occurred.");
            }
        } finally {
            setName("");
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
                        <CardTitle>Create an account</CardTitle>
                        <CardDescription>
                            Enter your information below to create your account
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={handleSubmit}>
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor="name">Name</FieldLabel>
                                    <Input
                                        id="name"
                                        type="text"
                                        placeholder="John Doe"
                                        autoComplete="name"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        required
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="email">
                                        Email
                                    </FieldLabel>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        value={email}
                                        autoComplete="email"
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        required
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="password">
                                        Password
                                    </FieldLabel>
                                    <Input
                                        id="password"
                                        type="password"
                                        value={password}
                                        autoComplete="new-password"
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        required
                                    />
                                    <FieldDescription>
                                        Must be at least 6 characters long.
                                    </FieldDescription>
                                </Field>

                                {formError && (
                                    <p className="text-sm text-red-500">
                                        {formError}
                                    </p>
                                )}

                                <Field>
                                    <Button type="submit" disabled={isLoading}>
                                        {isLoading
                                            ? "Creating..."
                                            : "Create Account"}
                                    </Button>

                                    <FieldDescription className="px-6 text-center">
                                        Already have an account?{" "}
                                        <a href="/auth/sign-in">Sign in</a>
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

export default SignupPage;
