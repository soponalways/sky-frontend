// "use client";

// import ThemeToggle from "./ThemeToggle";

// export default function Navbar() {

//     return (

//         <div className="bg-emerald-500 text-white p-4 flex justify-between">

//             <div>

//                 Velkei Admin

//             </div>

//             <div>

//                 Logout

//             </div>

//             <div>
//                 <ThemeToggle></ThemeToggle>
//             </div>

//         </div>

//     );

// }



"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    FaUsers,
    FaUser,
    FaFileAlt,
    FaList,
    FaChartLine,
    FaExclamationTriangle,
    FaUniversity,
    FaCreditCard,
    FaBan,
    FaPlusSquare,
    FaCogs,
    FaMoneyBill,
    FaCheckCircle,
    FaHistory,
    FaDownload,
    FaUpload,
    FaKey
} from "react-icons/fa";


const navItems = [

    {
        name: "Downline List",
        route: "/dashboard/downline-list",
        icon: FaUsers
    },

    {
        name: "My Account",
        route: "/dashboard/my-account",
        icon: FaUser
    },

    {
        name: "My Report",
        route: "/dashboard/my-report",
        icon: FaFileAlt
    },

    {
        name: "BetList",
        route: "/dashboard/bet-list",
        icon: FaList
    },

    {
        name: "BetListLive",
        route: "/dashboard/bet-list-live",
        icon: FaChartLine
    },

    {
        name: "Risk Management",
        route: "/dashboard/risk-management",
        icon: FaExclamationTriangle
    },

    {
        name: "Banking",
        route: "/dashboard/banking",
        icon: FaUniversity
    },

    {
        name: "Banking Method",
        route: "/dashboard/banking-method",
        icon: FaCreditCard
    },

    {
        name: "Block Market",
        route: "/dashboard/block-market",
        icon: FaBan
    },

    {
        name: "Add The Match",
        route: "/dashboard/add-match",
        icon: FaPlusSquare
    },

    {
        name: "Admin Setting",
        route: "/dashboard/admin-setting",
        icon: FaCogs
    },

    {
        name: "Company Payment",
        route: "/dashboard/company-payment",
        icon: FaMoneyBill
    },

    {
        name: "Result",
        route: "/dashboard/result",
        icon: FaCheckCircle
    },

    {
        name: "Old Result",
        route: "/dashboard/old-result",
        icon: FaHistory
    },

    {
        name: "Deposit Request",
        route: "/dashboard/deposit-request",
        icon: FaDownload
    },

    {
        name: "Withdraw Request",
        route: "/dashboard/withdraw-request",
        icon: FaUpload
    },

    {
        name: "Privileges",
        route: "/dashboard/privileges",
        icon: FaKey
    }

];


export default function Navbar() {
    const pathname = usePathname();

    return (

        <div className="w-full border-b shadow-sm
bg-emerald-500
dark:bg-gray-900">

            <div className="overflow-x-auto">

                <div className="flex gap-3 p-3 min-w-max">


                    {
                        navItems.map((item, index) => {

                            const Icon = item.icon;
                            const active = pathname === item.route;

                            return (

                                <Link
                                    key={index}
                                    href={item.route}

                                    className={`flex items-center gap-2
                                                px-4 py-2
                                                text-sm
                                                rounded-lg
                                                border
                                                border-white/40
                                                
                                                hover:bg-white
                                                hover:text-emerald-600
                                                dark:hover:bg-gray-800
                                                transition
                                                whitespace-nowrap
                                                ${active
                                            ?
                                            "text-emerald-600 border-white hover:text-cyan-500 bg-white hover:bg-emerald-600 shadow-md"
                                            :
                                            "text-white border-white/40 hover:bg-white hover:text-emerald-600 dark:hover:bg-gray-800"
                                        }`}

                                >

                                    <Icon size={14} />

                                    {item.name}

                                </Link>

                            );

                        })
                    }


                </div>

            </div>

        </div>

    );

}