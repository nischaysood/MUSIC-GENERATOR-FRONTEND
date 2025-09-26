"use client";

import { AuthView } from "@daveyplate/better-auth-ui";
import { useParams } from "next/navigation";

export default function AuthPage() {
    const params = useParams();
    const path = params?.pathname as string;

    return (
        <main
            key={path}
            className="container flex grow flex-col items-center justify-center self-center p-4 md:p-6"
        >
            <AuthView path={path} />
        </main>
    );
}