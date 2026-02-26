"use client";

import Link from "next/link";
import { AiFillHome } from "react-icons/ai";
import type { FC } from "react";

const HomeButton: FC = () => {
    return (
        <Link
            href="/dashboard"
            className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-700 text-white p-4 rounded-full shadow-lg transition-all duration-300"
            aria-label="Go to Home"
        >
            <AiFillHome size={24} />
        </Link>
    );
};

export default HomeButton;