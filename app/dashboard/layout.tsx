import HomeButton from "@/components/HomeButton";
import Navbar from "@/components/Navbar";

export default function DashboardLayout({

    children

}: {

    children: React.ReactNode

}) {

    return (

        <div className="min-h-screen">

            <Navbar />
            {/* <p>Sopon islam</p> */}
            <div className="p-6">

                {children}
                <HomeButton />
            </div>

        </div>

    );

}