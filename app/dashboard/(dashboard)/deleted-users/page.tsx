"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { User } from "@/types/User";

export default function DeletedUsersPage() {


    /*
    ==========================
    FETCH DELETED USERS
    ==========================
    */

    const { data, isLoading } = useQuery({

        queryKey: ["deleted-users"],

        queryFn: async () => {

            const res = await api.get("api/admin/deleted-users");

            return res.data;

        },

        staleTime: 1000 * 60 * 5

    });



    return (

        <div className="space-y-6">


            {/* Header */}

            <div className="bg-emerald-600 text-white p-3 rounded-lg">

                Deleted Users

            </div>



            {/* Table */}

            <div className="bg-white dark:bg-gray-900
rounded-xl
shadow
overflow-auto">

                <table className="w-full text-sm">


                    <thead
                        className="bg-gray-100 dark:bg-gray-800"
                    >

                        <tr>

                            <th className="p-3">ID</th>

                            <th>Username</th>

                            <th>Role</th>

                            <th>Status</th>

                            <th>Balance</th>

                            <th>Deleted</th>

                            <th>Created</th>

                        </tr>

                    </thead>



                    <tbody>

                        {
                            isLoading
                                ?

                                <tr>

                                    <td colSpan={7}
                                        className="text-center p-10">

                                        Loading...

                                    </td>

                                </tr>

                                :

                                data?.data?.length === 0

                                    ?

                                    <tr>

                                        <td colSpan={7}
                                            className="text-center p-10">

                                            No Deleted Users

                                        </td>

                                    </tr>

                                    :

                                    data.map((user: User) => (

                                        <tr
                                            key={user.id}
                                            className="border-t"
                                        >

                                            <td className="p-3">

                                                {user.id}

                                            </td>


                                            <td>

                                                {user.username}

                                            </td>


                                            <td>

                                                {user.role}

                                            </td>


                                            <td>

                                                Deleted

                                            </td>


                                            <td>

                                                {user?.Wallet?.balance || 0}

                                            </td>


                                            <td>

                                                {user.updatedAt?.slice(0, 10)}

                                            </td>


                                            <td>

                                                {user.createdAt?.slice(0, 10)}

                                            </td>


                                        </tr>

                                    ))

                        }


                    </tbody>

                </table>

            </div>


        </div>

    );

}