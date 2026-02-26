"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { depositChips } from "@/lib/depositApi";
import { useAuth } from "@/context/AuthContext";

export default function DepositChipsPage() {

    const [amount, setAmount] = useState("");
    const [targetedUserId, setTargetedUserId] = useState("");
    const { user, loading } = useAuth();



    const mutation = useMutation({

        mutationFn: depositChips,

        onSuccess: (data) => {
            console.log({ data });

            // alert("Deposit Successful");
            if (data.success === true) {
                alert(data.message)
            }

            setAmount("");
            setTargetedUserId("");

        },

        onError: (err) => {
            console.log(err);
            alert("Deposit Failed");

        }

    });



    const handleSubmit = (e: React.FormEvent) => {

        e.preventDefault();

        mutation.mutate({

            amount: Number(amount),
            targetUserId: targetedUserId

        });

    };



    return (

        <div className="max-w-xl mx-auto space-y-6">


            {/* Header */}

            <div className="bg-emerald-600 text-white p-3 rounded-lg">

                Deposit Chips

            </div>

            <div>
                <p>{`Your Balance is: ${loading ? "Loading..." : user?.Wallet?.balance} BDT`}</p>
            </div>

            {/* Form */}

            <form
                onSubmit={handleSubmit}

                className="bg-white dark:bg-gray-900
p-6
rounded-xl
shadow
space-y-5"
            >


                {/* Amount */}

                <div>

                    <label className="block mb-1 text-sm">

                        Amount

                    </label>

                    <input

                        type="number"

                        value={amount}

                        onChange={(e) => setAmount(e.target.value)}

                        required

                        className="w-full border p-3 rounded
dark:bg-gray-800"

                    />

                </div>



                {/* User ID */}

                <div>

                    <label className="block mb-1 text-sm">

                        Targeted User ID

                    </label>

                    <input

                        value={targetedUserId}

                        onChange={(e) => setTargetedUserId(e.target.value)}

                        required

                        className="w-full border p-3 rounded
dark:bg-gray-800"

                    />

                </div>



                {/* Button */}

                <button

                    type="submit"

                    disabled={mutation.isPending}

                    className="w-full
bg-emerald-500
text-white
p-3
rounded-lg
font-semibold
hover:bg-emerald-600
transition
disabled:opacity-50"

                >

                    {
                        mutation.isPending
                            ?
                            "Processing..."
                            :
                            "Deposit Chips"
                    }

                </button>


            </form>

        </div>

    );
}