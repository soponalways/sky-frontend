"use client";

// import { useQuery } from "@tanstack/react-query";
// import { api } from "@/lib/api";

type CheatBet = {
    id: number;
    username: string;
    betAmount: number;
    match: string;
    reason: string;
    createdAt: string;
};

export default function CheatBetsPage() {

    // const { data, isLoading, error } = useQuery({
    //     queryKey: ["cheat-bets"],
    //     queryFn: async () => {
    //         const res = await api.get("/cheat-bets");
    //         return res.data.data;
    //     },
    // });
    const isLoading = false;
    const data: CheatBet[] = []


    if (isLoading)
        return <div className="p-5">Loading...</div>;

    // if (error)
    //     return <div className="p-5">Error loading cheat bets</div>;


    return (
        <div className="p-5">

            {/* Title */}
            <h1 className="text-2xl font-bold mb-5">
                Cheat Bets
            </h1>


            <div className="bg-white shadow rounded-lg overflow-hidden">

                <table className="w-full text-sm text-left">

                    <thead className="bg-gray-100">

                        <tr>
                            <th className="p-3">ID</th>
                            <th className="p-3">Username</th>
                            <th className="p-3">Bet Amount</th>
                            <th className="p-3">Match</th>
                            <th className="p-3">Reason</th>
                            <th className="p-3">Date</th>
                        </tr>

                    </thead>

                    <tbody>

                        {data.length === 0 || data?.map((bet: CheatBet) => (

                            <tr
                                key={bet.id}
                                className="border-t hover:bg-gray-50"
                            >

                                <td className="p-3">
                                    {bet.id}
                                </td>

                                <td className="p-3 font-medium">
                                    {bet.username}
                                </td>

                                <td className="p-3">
                                    {bet.betAmount}
                                </td>

                                <td className="p-3">
                                    {bet.match}
                                </td>

                                <td className="p-3">

                                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded">

                                        {bet.reason}

                                    </span>

                                </td>

                                <td className="p-3">

                                    {new Date(
                                        bet.createdAt
                                    ).toLocaleDateString()}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

                {
                    data.length === 0 && <div className="p-10 text-center">

                        <h2 className="text-xl font-semibold text-gray-600">
                            No Cheat Bets Found
                        </h2>

                        <p className="text-gray-400 mt-2">
                            There are currently no suspicious bets detected.
                        </p>

                    </div>
                }

            </div>

        </div>
    );
}