import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
    Github01Icon,
    Linkedin01Icon,
    NewTwitterIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const Home = () => {
    return (
        <main className="min-h-screen flex items-center justify-center px-6 bg-linear-to-b from-background to-muted/40">
            <div className="text-center max-w-2xl space-y-8">
                <div className="space-y-4">
                    <h1 className="text-6xl font-bold tracking-tight">
                        Sync{" "}
                        <span className="bg-linear-to-r from-primary to-blue-500 bg-clip-text text-transparent">
                            Sketch
                        </span>
                    </h1>

                    <p className="text-lg text-muted-foreground leading-relaxed">
                        An open-source, self-hostable whiteboard where you can
                        sketch ideas and collaborate in real time.
                    </p>
                </div>

                <div className="flex flex-col items-center gap-4 mt-10  ">
                    <Button asChild size="lg" className="rounded-full px-8">
                        <Link href="/dashboard">Open Dashboard</Link>
                    </Button>

                    <div className="space-y-2 mt-10">
                        <p className="text-sm text-muted-foreground text-center">
                            Made by{" "}
                            <a
                                href="https://npjha.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Portfolio"
                                className="underline"
                            >
                                Neelabh Priyam Jha
                            </a>
                        </p>

                        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center justify-center gap-5 text-muted-foreground">
                                <a
                                    href="https://github.com/athena-seguace"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="p-2 rounded-full hover:bg-muted hover:text-foreground transition-colors"
                                >
                                    <HugeiconsIcon
                                        icon={Github01Icon}
                                        className="size-6"
                                    />
                                </a>

                                <a
                                    href="https://linkedin.com/in/neelabh-priyam-jha"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="p-2 rounded-full hover:bg-muted hover:text-foreground transition-colors"
                                >
                                    <HugeiconsIcon
                                        icon={Linkedin01Icon}
                                        className="size-6"
                                    />
                                </a>

                                <a
                                    href="https://twitter.com/athena_seguace"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Twitter"
                                    className="p-2 rounded-full hover:bg-muted hover:text-foreground transition-colors"
                                >
                                    <HugeiconsIcon
                                        icon={NewTwitterIcon}
                                        className="size-6"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Home;
