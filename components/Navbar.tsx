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
        route: "/downline-list",
        icon: FaUsers
    },

    {
        name: "My Account",
        route: "/my-account",
        icon: FaUser
    },

    {
        name: "My Report",
        route: "/my-report",
        icon: FaFileAlt
    },

    {
        name: "BetList",
        route: "/bet-list",
        icon: FaList
    },

    {
        name: "BetListLive",
        route: "/bet-list-live",
        icon: FaChartLine
    },

    {
        name: "Risk Management",
        route: "/risk-management",
        icon: FaExclamationTriangle
    },

    {
        name: "Banking",
        route: "/banking",
        icon: FaUniversity
    },

    {
        name: "Banking Method",
        route: "/banking-method",
        icon: FaCreditCard
    },

    {
        name: "Block Market",
        route: "/block-market",
        icon: FaBan
    },

    {
        name: "Add The Match",
        route: "/add-match",
        icon: FaPlusSquare
    },

    {
        name: "Admin Setting",
        route: "/admin-setting",
        icon: FaCogs
    },

    {
        name: "Company Payment",
        route: "/company-payment",
        icon: FaMoneyBill
    },

    {
        name: "Result",
        route: "/result",
        icon: FaCheckCircle
    },

    {
        name: "Old Result",
        route: "/old-result",
        icon: FaHistory
    },

    {
        name: "Deposit Request",
        route: "/deposit-request",
        icon: FaDownload
    },

    {
        name: "Withdraw Request",
        route: "/withdraw-request",
        icon: FaUpload
    },

    {
        name: "Privileges",
        route: "/privileges",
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