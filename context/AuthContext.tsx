"use client";

// import { createContext, useContext } from "react";
// import { useQuery } from "@tanstack/react-query";
// import { api } from "@/lib/api"; // তোমার axios instance

// const AuthContext = createContext<any>(null);

// export const AuthProvider = ({ children }: any) => {

//     const { data: user, isLoading, refetch } = useQuery({
//         queryKey: ["me"],
//         queryFn: async () => {
//             const res = await api.get("/api/auth/me");
//             return res.data;
//         },
//         retry: false, // token invalid হলে বারবার try করবে না
//     });

//     return (
//         <AuthContext.Provider
//             value={{
//                 user: user ?? null,
//                 loading: isLoading,
//                 refetchUser: refetch
//             }}
//         >
//             {children}
//         </AuthContext.Provider>
//     );
// };

// export const useAuth = () => useContext(AuthContext);

import { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { AuthContextType, User } from "@/types/User";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {

    const { data: user, isLoading, refetch } = useQuery<User>({
        queryKey: ["me"],
        queryFn: async () => {
            const res = await api.get("/api/auth/me");
            return res.data;
        },
        retry: false,
    });

    return (
        <AuthContext.Provider
            value={{
                user: user ?? null,
                loading: isLoading,
                refetchUser: refetch
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};