"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { User } from "@/types/User";

export default function SearchUsersPage() {

    const queryClient = useQueryClient();

    const [search, setSearch] = useState("");



    /*
    ==========================
    SEARCH USERS QUERY
    ==========================
    */

    const { data, isLoading } = useQuery({

        queryKey: ["search-users", search],

        queryFn: async () => {

            const res = await api.get("api/admin/search-users", {

                params: {
                    username: search,
                },

            });

            return res.data;

        },

        enabled: search.length > 0,

    });



    /*
    ==========================
    DELETE USER
    ==========================
    */

    const deleteUser = useMutation({

        mutationFn: async (id: number) => {

            return api.delete(`/users/${id}`);

        },

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["search-users"]
            });

        }

    });



    /*
    ==========================
    BLOCK USER
    ==========================
    */

    const blockUser = useMutation({

        mutationFn: async (id: number) => {

            return api.patch(`/users/block/${id}`);

        },

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["search-users"]
            });

        }

    });



    /*
    ==========================
    UNBLOCK USER
    ==========================
    */

    const unblockUser = useMutation({

        mutationFn: async (id: number) => {

            return api.patch(`/users/unblock/${id}`);

        },

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["search-users"]
            });

        }

    });



    return (

        <div className="p-4">

            {/* HEADER */}

            <div className="bg-slate-800 text-white px-4 py-2 rounded">

                Search Users

            </div>



            {/* SEARCH BAR */}

            <div className="flex gap-3 mt-4">

                <input
                    type="text"
                    placeholder="Search username..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border p-2 w-80 rounded"
                />

                <button
                    className="bg-yellow-400 px-4 py-2 rounded font-semibold"
                >
                    Search
                </button>

            </div>



            {/* TABLE */}


            <div className="mt-5 border rounded">

                <table className="w-full">

                    <thead className="bg-gray-200">

                        <tr>

                            <th>ID</th>
                            <th>Username</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Balance</th>
                            <th>Created</th>
                            <th>Actions</th>

                        </tr>

                    </thead>



                    <tbody>

                        {isLoading && (

                            <tr>
                                <td colSpan={7} className="text-center p-5">
                                    Loading...
                                </td>
                            </tr>

                        )}



                        {data?.data?.map((user: User) => (

                            <tr
                                key={user.id}
                                className="border-t"
                            >

                                <td>{user.id}</td>

                                <td>{user.username}</td>

                                <td>{user.role}</td>

                                <td>

                                    {user.isActive
                                        ? "Active"
                                        : "Blocked"}

                                </td>

                                <td>

                                    {user?.Wallet?.balance || 0}

                                </td>

                                <td>

                                    {user.createdAt.slice(0, 10)}

                                </td>



                                <td className="flex gap-2 flex-wrap p-2">

                                    <button
                                        className="bg-red-500 text-white px-2 py-1 rounded"
                                        onClick={() => deleteUser.mutate(user.id)}
                                    >
                                        Delete
                                    </button>



                                    {user.isActive ? (

                                        <button
                                            className="bg-gray-600 text-white px-2 py-1 rounded"
                                            onClick={() => blockUser.mutate(user.id)}
                                        >
                                            Block
                                        </button>

                                    ) : (
                                        <button
                                            className="bg-green-600 text-white px-2 py-1 rounded"
                                            onClick={() => unblockUser.mutate(user.id)}
                                        >
                                            Unblock
                                        </button>
                                    )}



                                    <button
                                        className="bg-blue-500 text-white px-2 py-1 rounded"
                                    >
                                        Add Balance
                                    </button>



                                    <button
                                        className="bg-purple-500 text-white px-2 py-1 rounded"
                                    >
                                        Logs
                                    </button>



                                    <button
                                        className="bg-orange-500 text-white px-2 py-1 rounded"
                                    >
                                        Transactions
                                    </button>



                                    <button
                                        className="bg-black text-white px-2 py-1 rounded"
                                    >
                                        Details
                                    </button>


                                </td>

                            </tr>

                        ))}



                    </tbody>

                </table>

            </div>

        </div>

    );

}