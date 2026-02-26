"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { api } from "@/lib/api";

export default function ChangePasswordPage() {

    const [password, setPassword] = useState("");
    const [verifyPassword, setVerifyPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showVerifyPassword, setShowVerifyPassword] = useState(false);


    const changePasswordMutation = useMutation({

        mutationFn: async () => {

            /*
            ===============================
            API CALL PLACE
            ===============================
            */
            const res = await api.post("api/admin/change-own-password", {

                newPassword: password

            });

            return res.data;

        },

        onSuccess: () => {

            alert("Password changed successfully");

        },

        onError: () => {

            alert("Password change failed");

        }

    });



    const handleSubmit = (e: React.FormEvent) => {

        e.preventDefault();


        /*
        ===============================
        PASSWORD MATCH CHECK
        ===============================
        */

        if (password !== verifyPassword) {

            alert("Password mismatch");

            return;
        }


        changePasswordMutation.mutate();

    };



    return (

        <div className="p-6 max-w-md mx-auto border rounded-2xl border-emerald-300 drop-shadow-2xl drop-shadow-emerald-300">

            <h1 className="text-2xl font-bold mb-6">
                Change Password
            </h1>



            <form onSubmit={handleSubmit} className="space-y-4">


                {/* Password */}

                <div>

                    <label className="block mb-1">
                        New Password
                    </label>


                    <div className="relative">

                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border p-2 rounded pr-10"
                        />


                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-3"
                        >

                            {showPassword ? (
                                <FaEyeSlash />
                            ) : (
                                <FaEye />
                            )}

                        </button>


                    </div>

                </div>



                {/* Verify Password */}

                <div>

                    <label className="block mb-1">
                        Verify Password
                    </label>


                    <div className="relative">

                        <input
                            type={showVerifyPassword ? "text" : "password"}
                            value={verifyPassword}
                            onChange={(e) => setVerifyPassword(e.target.value)}
                            className="w-full border p-2 rounded pr-10"
                        />


                        <button
                            type="button"
                            onClick={() => setShowVerifyPassword(!showVerifyPassword)}
                            className="absolute right-3 top-3"
                        >

                            {showVerifyPassword ? (
                                <FaEyeSlash />
                            ) : (
                                <FaEye />
                            )}

                        </button>

                    </div>

                </div>



                {/* Submit */}

                <button
                    type="submit"
                    className="bg-emerald-600 text-white px-4 py-2 rounded w-full"
                >

                    {changePasswordMutation.isPending ? "Updating..." : "Change Password"}

                </button>


            </form>


        </div>
    );

}