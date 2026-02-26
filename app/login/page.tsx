"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function LoginPage() {

    const router = useRouter();

    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            // 🔥 এখানে backend login API call হবে

            const res = await api.post("api/auth/login", {
                username,
                password
            });

            console.log(res);

            // ✅ Backend success হলে token save করবে

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("userId", res.data.userId);

            // ✅ redirect dashboard

            if (res.data?.success === true) {
                router.push("/dashboard");
            }

        } catch (e) {

            console.log(e);

        }

    };


    return (

        <div className="h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">

            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow w-87.5">

                <h2 className="text-2xl font-bold mb-6 text-center">

                    Velkei Login

                </h2>

                <input
                    placeholder="Username"
                    className="w-full border p-3 rounded mb-4"
                    onChange={(e) => setUserName(e.target.value)}
                />

                <input
                    placeholder="Password"
                    type="password"
                    className="w-full border p-3 rounded mb-4"
                    onChange={(e) => setPassword(e.target.value)}

                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-emerald-500 text-white p-3 rounded-xl"
                >

                    Login

                </button>

            </div>

        </div>

    );
}