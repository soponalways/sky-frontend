"use client";

import Link from "next/link";

import {
    FaKey,
    FaCoins,
    FaSearch,
    FaGlobe,
    FaTools,
    FaUsers,
    FaHandshake,
    FaEye,
    FaLayerGroup,

    FaPlayCircle,
    FaStopCircle,
    FaTimesCircle,
    FaBolt,
    FaPauseCircle,

    FaCommentDots,
    FaBullhorn,
    FaInfoCircle,
    FaImage,
    FaUserSlash,
    FaLock,
    FaTrash,
    FaUserSecret,

    FaFutbol,
    FaCog,
    FaDesktop,
    FaFlag

} from "react-icons/fa";


const sections = [

    {
        title: "GENERAL SETTINGS",
        items: [

            { name: "CHANGE PASSWORD", icon: FaKey, route: "/dashboard/change-password", color: "border-red-400 text-red-500" },

            { name: "DEPOSIT CHIPS", icon: FaCoins, route: "/dashboard/deposit-chips", color: "border-green-500 text-green-500" },

            { name: "SEARCH USERS", icon: FaSearch, route: "/dashboard/search-users", color: "border-purple-500 text-purple-500" },

            { name: "WEBSITE SETTING", icon: FaGlobe, route: "/dashboard/website-setting", color: "border-blue-500 text-blue-500" },

            { name: "DEFAULT SETTING", icon: FaTools, route: "/dashboard/default-setting", color: "border-orange-500 text-orange-500" },

            { name: "CONCURRENT USERS", icon: FaUsers, route: "/dashboard/concurrent-users", color: "border-gray-700 text-gray-700 dark:text-gray-300" },

            { name: "P2P SETTINGS", icon: FaHandshake, route: "/dashboard/p2p-settings", color: "border-green-600 text-green-600" },

            { name: "SURVEILLANCE", icon: FaEye, route: "/dashboard/surveillance", color: "border-red-500 text-red-500" },

            { name: "WHITELABELS LIMIT", icon: FaLayerGroup, route: "/dashboard/whitelabel-limit", color: "border-gray-700 text-gray-700 dark:text-gray-300" }

        ]
    },

    {
        title: "MATCH & BETS",
        items: [

            { name: "ACTIVE MATCH LIST", icon: FaPlayCircle, route: "/dashboard/active-match", color: "border-green-500 text-green-500" },

            { name: "IN-ACTIVE MATCH LIST", icon: FaStopCircle, route: "/dashboard/inactive-match", color: "border-gray-700 text-gray-700 dark:text-gray-300" },

            { name: "REJECTED BETS", icon: FaTimesCircle, route: "/dashboard/rejected-bets", color: "border-red-500 text-red-500" },

            { name: "UPDATE FANCY STATUS", icon: FaBolt, route: "/dashboard/update-fancy", color: "border-orange-500 text-orange-500" },

            { name: "SUSPENDED RESULT", icon: FaPauseCircle, route: "/dashboard/suspended-result", color: "border-purple-500 text-purple-500" }

        ]
    },

    {
        title: "USER & MESSAGE SETTINGS",
        items: [

            { name: "USER MESSAGE", icon: FaCommentDots, route: "/dashboard/user-message", color: "border-blue-500 text-blue-500" },

            { name: "HYPER MESSAGE", icon: FaBullhorn, route: "/dashboard/hyper-message", color: "border-orange-500 text-orange-500" },

            { name: "IMPORTANT MESSAGE", icon: FaInfoCircle, route: "/dashboard/important-message", color: "border-green-500 text-green-500" },

            { name: "IMAGE MESSAGE", icon: FaImage, route: "/dashboard/image-message", color: "border-blue-500 text-blue-500" },

            { name: "IN-ACTIVE USERS", icon: FaUserSlash, route: "/dashboard/inactive-users", color: "border-red-500 text-red-500" },

            { name: "BET LOCKED USERS", icon: FaLock, route: "/dashboard/bet-locked-users", color: "border-gray-700 text-gray-700 dark:text-gray-300" },

            { name: "DELETED USERS", icon: FaTrash, route: "/dashboard/deleted-users", color: "border-red-500 text-red-500" },

            { name: "CHEAT BETS", icon: FaUserSecret, route: "/dashboard/cheat-bets", color: "border-purple-500 text-purple-500" }

        ]
    },

    {
        title: "COMMON /dashboard/ WEBSITE",
        items: [

            { name: "SPORTS MAIN MARKET", icon: FaFutbol, route: "/dashboard/sports-market", color: "border-blue-500 text-blue-500" },

            { name: "ALL WEBSITE SETTING", icon: FaCog, route: "/dashboard/all-website-setting", color: "border-gray-700 text-gray-700 dark:text-gray-300" },

            { name: "DASHBOARD IMAGE", icon: FaDesktop, route: "/dashboard/dashboard-image", color: "border-green-500 text-green-500" },

            { name: "BANNER SETTING", icon: FaFlag, route: "/dashboard/banner-setting", color: "border-orange-500 text-orange-500" }

        ]
    }

];



export default function DashboardPage() {

    return (

        <div className="space-y-10">

            {
                sections.map((section, index) => (

                    <div key={index}>

                        {/* Section Title */}

                        <div className="bg-gray-200 dark:bg-gray-800
px-4 py-2
font-semibold
text-gray-700 dark:text-gray-200
border-l-4 border-emerald-500
mb-4">

                            {section.title}

                        </div>


                        {/* Cards */}

                        <div className="flex flex-wrap gap-6">

                            {
                                section.items.map((item, i) => {

                                    const Icon = item.icon;

                                    return (

                                        <Link
                                            href={item.route}
                                            key={i}

                                            className={`

w-42.5

bg-white dark:bg-gray-900

rounded-xl

shadow

p-6

text-center

hover:shadow-lg

transition

border-t-4

${item.color}

`}

                                        >

                                            <div className="flex flex-col items-center gap-3">

                                                <Icon size={28} />

                                                <div className="text-sm font-semibold">

                                                    {item.name}

                                                </div>

                                            </div>

                                        </Link>

                                    );

                                })
                            }

                        </div>

                    </div>

                ))
            }

        </div>

    );
}