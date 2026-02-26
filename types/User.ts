export type Role = "OWNER" | "ADMIN" | "MASTER" | "AGENT" | "PLAYER";

export interface User {
    id: number;
    username: string;
    role: Role;
    roleId: number;
    parentId?: number | null;
    isBetLocked: boolean;
    isActive: boolean;
    isDeleted: boolean;
    status: string;
    referralCode?: string | null;
    referredBy?: string | null;
    commission_rate: number;
    createdAt: string; // ISO string
    updatedAt: string; // ISO string
    Wallet: {
        id: number,
        balance: number
    }
};

export interface AuthContextType {
    user: User | null;
    loading: boolean;
    refetchUser: () => void; // TanStack Query refetch function
}