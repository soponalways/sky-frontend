"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

type User = {
    id: number;
    username: string;
    role: string;
    status: string;
    isActive: boolean;
    createdAt: string;
    Wallet?: {
        balance: string;
    };
};

export default function InactiveUsersPage() {

    // Fetch Inactive Users
    const { data, isLoading, error } = useQuery({
        queryKey: ["inactive-users"],
        queryFn: async () => {
            const res = await api.get("api/admin/inactive-users");
            return res.data;
        },
    });

    if (isLoading) return <div className="p-5">Loading...</div>;

    if (error) return <div className="p-5">Error loading users</div>;

    return (
        <div className="p-5">

            {/* Title */}
            <h1 className="text-2xl font-bold mb-5">
                In-Active Users
            </h1>

            {/* Table */}
            <div className="bg-white shadow rounded-lg overflow-hidden">

                <table className="w-full text-sm text-left">

                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3">ID</th>
                            <th className="p-3">Username</th>
                            <th className="p-3">Role</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Balance</th>
                            <th className="p-3">Created</th>
                        </tr>
                    </thead>

                    <tbody>

                        {data?.data.length !== 0 && data?.data?.map((user: User) => (
                            <tr
                                key={user.id}
                                className="border-t hover:bg-gray-50"
                            >
                                <td className="p-3">{user.id}</td>

                                <td className="p-3 font-medium">
                                    {user.username}
                                </td>

                                <td className="p-3">
                                    {user.role}
                                </td>

                                <td className="p-3">
                                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded">
                                        Inactive
                                    </span>
                                </td>

                                <td className="p-3">
                                    {user?.Wallet?.balance || "0"}
                                </td>

                                <td className="p-3">
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>
                {data?.data.length !== 0 || <div>
                    <p className="text-center text-xl font-semibold text-emerald-400 my-6
                    ">Have No Inactive Users on this website</p>
                </div>}


            </div>

        </div>
    );
}