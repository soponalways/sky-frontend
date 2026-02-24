"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {

    const { theme, setTheme } = useTheme();

    return (

        <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
        >

            <option value="light">

                Light

            </option>

            <option value="dark">

                Dark

            </option>

            <option value="system">

                System

            </option>

        </select>

    );

}