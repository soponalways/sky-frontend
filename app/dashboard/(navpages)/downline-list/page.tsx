// // app/dashboard/downline-list/page.tsx
// import React from 'react';

// const DownlineList = () => {
//     return (
//         <div>
//             <h1>Downline List</h1>
//             <p>Content for Downline List</p>
//         </div>
//     );
// };

// export default DownlineList;
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDownlineList } from "@/lib/downlineApi";

type agentDataResponse = {
    account: string,
    website: string,
    creditRef: number,
    balance: number,
    exposure: number,
    available: number,
    playerBalance: number,
    referencePL: number,
    status: string
}

export default function DownlinePage() {
    /**
     * 
     * [
{
account:"admin1",
website:"velkei.com",
creditRef:1000,
balance:500,
exposure:200,
available:300,
playerBalance:100,
referencePL:50,
status:"Active"
}
]
     *  */

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("active");


    // Tanstack Query API Call

    // const { data, isLoading } = useQuery({

    //     queryKey: ["downline", search, status],

    //     queryFn: () => getDownlineList(search, status),

    //     staleTime: 1000 * 60 * 5

    // });
    const data = [
        {
            account: "admin1",
            website: "velkei.com",
            creditRef: 1000,
            balance: 500,
            exposure: 200,
            available: 300,
            playerBalance: 100,
            referencePL: 50,
            status: "Active"
        },
        {
            account: "admin2",
            website: "velkei.com",
            creditRef: 1000,
            balance: 500,
            exposure: 200,
            available: 300,
            playerBalance: 100,
            referencePL: 50,
            status: "Active"
        }
    ];
    const isLoading = false;


    return (

        <div className="space-y-6">


            {/* Header */}

            <div className="bg-emerald-600 text-white p-3 rounded-lg">

                Downline List

            </div>



            {/* Search Area */}

            <div className="bg-white dark:bg-gray-900
p-4
rounded-xl
shadow
flex flex-wrap gap-4 items-center">

                <input

                    placeholder="Find member..."

                    className="border p-2 rounded w-62.5"

                />

                <button
                    className="bg-yellow-500 px-4 py-2 rounded text-black font-semibold"
                >

                    Search

                </button>


                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="border p-2 rounded"
                >

                    <option value="active">

                        Active

                    </option>

                    <option value="inactive">

                        Inactive

                    </option>

                </select>


                <div className="ml-auto flex gap-3">

                    <button
                        className="bg-emerald-500 text-white px-4 py-2 rounded"
                    >

                        Add Senior Super

                    </button>

                    <button
                        className="border px-4 py-2 rounded"
                    >

                        Refresh

                    </button>

                </div>

            </div>



            {/* Balance Cards */}

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">


                {
                    [
                        "Total Balance",
                        "Total Exposure",
                        "Total Avail bal",
                        "Balance",
                        "Available Balance",
                        "Total Player Balance"
                    ].map((title, i) => (

                        <div
                            key={i}

                            className="bg-white dark:bg-gray-900
p-4
rounded-xl
shadow"
                        >

                            <div className="text-sm text-gray-500">

                                {title}

                            </div>

                            <div className="text-xl font-bold">

                                PBU 0.00

                            </div>

                        </div>

                    ))
                }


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

                            <th className="p-3">Sr.No</th>
                            <th>Account</th>
                            <th>Website Name</th>
                            <th>Credit Ref.</th>
                            <th>Balance</th>
                            <th>Player Exposure</th>
                            <th>Avail bal</th>
                            <th>Player Balance</th>
                            <th>Reference P/L</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>

                    </thead>


                    <tbody>

                        {
                            isLoading
                                ?

                                <tr>

                                    <td colSpan={11}
                                        className="text-center p-10">

                                        Loading...

                                    </td>

                                </tr>

                                :

                                data?.length === 0

                                    ?

                                    <tr>

                                        <td colSpan={11}
                                            className="text-center p-10">

                                            No records found

                                        </td>

                                    </tr>

                                    :

                                    data.map((row: agentDataResponse, index: number) => (

                                        <tr
                                            key={index}
                                            className="border-t"
                                        >

                                            <td className="p-3">

                                                {index + 1}

                                            </td>

                                            <td>

                                                {row.account}

                                            </td>

                                            <td>

                                                {row.website}

                                            </td>

                                            <td>

                                                {row.creditRef}

                                            </td>

                                            <td>

                                                {row.balance}

                                            </td>

                                            <td>

                                                {row.exposure}

                                            </td>

                                            <td>

                                                {row.available}

                                            </td>

                                            <td>

                                                {row.playerBalance}

                                            </td>

                                            <td>

                                                {row.referencePL}

                                            </td>

                                            <td>

                                                {row.status}

                                            </td>

                                            <td>

                                                View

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