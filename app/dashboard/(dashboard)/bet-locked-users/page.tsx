"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

type User = {
    id: number;
    username: string;
    role: string;
    isBetLocked: boolean;
    createdAt: string;
    Wallet?: {
        balance: string;
    };
};

export default function BetLockedUsersPage() {

    const { data, isLoading, error } = useQuery({
        queryKey: ["bet-locked-users"],
        queryFn: async () => {
            const res = await api.get("api/admin/users/bet-locked");
            return res.data;
        },
    });


    if (isLoading)
        return <div className="p-5">Loading...</div>;

    if (error)
        return <div className="p-5">Error loading users</div>;


    return (
        <div className="p-5">

            {/* Title */}
            <h1 className="text-2xl font-bold mb-5">
                Bet Locked Users
            </h1>


            <div className="bg-white shadow rounded-lg overflow-hidden">

                {data?.data?.length === 0 ? (

                    <div className="p-10 text-center">

                        <h2 className="text-xl font-semibold text-gray-600">
                            No Bet Locked Users Found
                        </h2>

                        <p className="text-gray-400 mt-2">
                            Currently there are no users with bet locked status.
                        </p>

                    </div>

                ) : (

                    <table className="w-full text-sm text-left">

                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3">ID</th>
                                <th className="p-3">Username</th>
                                <th className="p-3">Role</th>
                                <th className="p-3">Bet Status</th>
                                <th className="p-3">Balance</th>
                                <th className="p-3">Created</th>
                            </tr>
                        </thead>

                        <tbody>

                            {data?.data?.map((user: User) => (

                                <tr
                                    key={user.id}
                                    className="border-t hover:bg-gray-50"
                                >

                                    <td className="p-3">
                                        {user.id}
                                    </td>

                                    <td className="p-3 font-medium">
                                        {user.username}
                                    </td>

                                    <td className="p-3">
                                        {user.role}
                                    </td>

                                    <td className="p-3">
                                        <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                                            Locked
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

                )}

            </div>

        </div>
    );
}