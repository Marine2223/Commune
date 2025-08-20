import { ArrowDownUp, Facebook, Mail, Twitter, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
    const [activeLink, setActiveLink] = useState<string | null>(null);
    const [showCommuneMenu, setShowCommuneMenu] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const villages = [
        "Agondji", "Agouna", "Dan", "Djidja", "Dohouinmè", "Gobè",
        "Oungbegame", "Mougnon", "Monsourou", "Outo", "Sèto", "Zounkon",
    ];

    return (
        <div className="h-auto bg-blue-950 fixed w-full shadow-2xl z-20">

 {/* Menu Desktop */}
            <div className="hidden md:flex justify-center">
                <div className="p-5 w-[70vw] bg-white text-center rounded-b-2xl">
                    {villages.map((village) => (
                        <Link
                            key={village}
                            to={`/${village}`}
                            onClick={() => setActiveLink(village)}
                            className={`p-2 text-[14px] pl-3 pr-3 rounded-2xl transition-colors duration-300 ${activeLink === village
                                ? "bg-amber-400 hover:bg-amber-500 text-black"
                                : "hover:bg-amber-300"
                                }`}
                        >
                            {village}
                        </Link>
                    ))}
                </div>
            </div>


            {/* Haut : Logo + icônes + bouton menu mobile */}
            <div className="flex justify-between items-center px-4 md:px-24 py-2 text-white">
                <div className="flex items-center gap-4">
                    <img src="/finis2.png" alt="" className="h-10 w-auto object-cover" />
                    <div>
                        <p>COMMUNE DE DJIDJA</p>
                        <div className="flex">
                            <div className="bg-green-700 h-2 w-14"></div>
                            <div className="bg-amber-300 h-2 w-14"></div>
                            <div className="bg-red-600 h-2 w-12"></div>
                        </div>
                    </div>
                </div>


                <div className="hidden md:flex justify-between items-center px-24 text-white">
                    <div className="text-xl flex">
                        <div className="pl-5 rounded-2xl p-2 flex space-x-4 relative pr-96">
                            {["Accueil", "Tourisme", "Culture"].map((item) => (
                            <Link
                                key={item}
                                to={`/${item}`}
                                onClick={() => {
                                    setActiveLink(item);
                                    setShowCommuneMenu(false);
                                }}
                                className={`p-2 text-[20px] pl-3 pr-3 rounded-2xl transition-colors duration-300 ${activeLink === item
                                    ? "bg-amber-400 hover:bg-amber-500 text-black"
                                    : "hover:bg-amber-300"
                                    }`}
                            >
                                {item}
                            </Link>
                        ))}

                        <button
                            onClick={() => {
                                setActiveLink("Commune");
                                setShowCommuneMenu(!showCommuneMenu);
                            }}
                            className={`p-2 text-[20px] pl-3 pr-3 rounded-2xl transition-colors duration-300 ${activeLink === "Commune"
                                ? "bg-amber-400 hover:bg-amber-500 text-black"
                                : "hover:bg-amber-300"
                                }`}
                        >
                            Commune
                        </button>

                            {showCommuneMenu && (
                                <div className="absolute top-full mt-2 left-78 bg-white shadow-lg rounded-lg z-10 w-48 text-center">
                                    {[
                                        { label: "Historique", path: "/historique" },
                                        { label: "Atouts", path: "/atouts" },
                                        { label: "Mairie", path: "/mairie" },
                                    ].map((sub) => (
                                        <Link
                                            key={sub.label}
                                            to={sub.path}
                                            onClick={() => setShowCommuneMenu(false)}
                                            className="block px-4 py-2 hover:bg-amber-300 text-black"
                                        >
                                            {sub.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>



                <div className="flex items-center gap-4">
                    <a className="hover:text-black" href="#"><Mail /></a>
                    <a className="hover:text-black" href="#"><Facebook /></a>
                    <a className="hover:text-black" href="#"><Twitter /></a>
                    {/* <Link to="/Register" className="hover:text-black"><ArrowDownUp /></Link> */}
                    <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden">
                        <Menu />
                    </button>
                </div>
            </div>

           
            
            {/* Menu Mobile */}
            {mobileOpen && (
                <div className="md:hidden bg-white text-black px-4 py-4 space-y-4">
                    {["Accueil", "Tourisme", "Culture", "Commune"].map((item) => (
                        <div key={item}>
                            <button
                                onClick={() => {
                                    setActiveLink(item);
                                    if (item === "Commune") {
                                        setShowCommuneMenu(!showCommuneMenu);
                                    } else {
                                        setShowCommuneMenu(false);
                                        setMobileOpen(false);
                                    }
                                }}
                                className={`block w-full text-left p-2 text-[18px] rounded-md ${activeLink === item ? "bg-amber-400" : "hover:bg-amber-200"}`}
                            >
                                {item}
                            </button>

                            {item === "Commune" && showCommuneMenu && (
                                <div className="ml-4">
                                    {[
                                        { label: "Historique", path: "/historique" },
                                        { label: "Atouts", path: "/atouts" },
                                        { label: "Mairie", path: "/mairie" },
                                    ].map((sub) => (
                                        <Link
                                            key={sub.label}
                                            to={sub.path}
                                            onClick={() => setMobileOpen(false)}
                                            className="block px-3 py-1 hover:bg-amber-300 rounded-md"
                                        >
                                            {sub.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}

                    <div className="flex flex-wrap gap-2">
                        {villages.map((village) => (
                            <Link
                                key={village}
                                to={`/${village}`}
                                onClick={() => setMobileOpen(false)}
                                className={`block px-2 py-1 text-[18px] rounded-xl ${activeLink === village ? "bg-amber-400" : "hover:bg-amber-200"}`}
                            >
                                {village}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;
