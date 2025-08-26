import { useEffect, useState } from "react"
import Chart from "react-apexcharts"

const primary = {
    50: "#f3f1ff",
    100: "#e9e5ff",
    200: "#d5cfff",
    300: "#b7a9ff",
    400: "#9478ff",
    500: "#7341ff",
    600: "#631bff",
    700: "#611bf8",
    800: "#4607d0",
    900: "#3c08aa",
    950: "#220174",
    DEFAULT: "#611bf8",
    baseValue: "#611BF8"
}
const neutral = {
    50: "#f7f7f7",
    100: "#eeeeee",
    200: "#e0e0e0",
    300: "#cacaca",
    400: "#b1b1b1",
    500: "#999999",
    600: "#7f7f7f",
    700: "#676767",
    800: "#545454",
    900: "#464646",
    950: "#282828",
    baseValue: "#FFFFFF"
}

const Component = () => {
    const [theme, setTheme] = useState(localStorage.getItem("theme") ? localStorage.getItem("theme") : "light")
    useEffect(() => {
        localStorage.setItem('theme', theme)
        const localTheme = localStorage.getItem("theme")
        document.querySelector("html").setAttribute("data-theme", localTheme)
    }, [theme])

    const handleToggle = (e) => {
        if (e.target.checked) {
            setTheme("dark")
        } else {
            setTheme("light")
        }
    }
    return (
        < div id="" >
            <div className="flex h-screen">
                {/* Sidebar */}
                <div className="w-64 h-full border-r border-gray-500 shadow-sm">
                    <div className="flex items-center justify-center h-16 border-b border-gray-500">
                        <h1 className="text-xl font-bold text-[#FF6600]">SchoolManager</h1>
                    </div>
                    <nav className="mt-6">
                        <div className="px-4">
                            <div className="flex items-center px-4 py-3 text-[#FF6600] bg-orange-50 rounded-lg">
                                <span className="material-symbols-outlined mr-3">dashboard</span>
                                <span className="font-medium">Dashboard</span>
                            </div>
                            <div className="flex items-center px-4 py-3 mt-2 text-gray-600 rounded-lg hover:bg-orange-50 hover:text-[#FF6600] transition-colors duration-200">
                                <span className="material-symbols-outlined mr-3 text-base-content">how_to_reg</span>
                                <span className="font-medium text-base-content">Inscriptions</span>
                            </div>
                            <div className="flex items-center px-4 py-3 mt-2 text-gray-600 rounded-lg hover:bg-orange-50 hover:text-[#FF6600] transition-colors duration-200">
                                <span className="material-symbols-outlined mr-3">payments</span>
                                <span className="font-medium">Finances</span>
                            </div>
                            <div className="flex items-center px-4 py-3 mt-2 text-gray-600 rounded-lg hover:bg-orange-50 hover:text-[#FF6600] transition-colors duration-200">
                                <span className="material-symbols-outlined mr-3">admin_panel_settings</span>
                                <span className="font-medium">Administration</span>
                            </div>
                            <div className="flex items-center px-4 py-3 mt-2 text-gray-600 rounded-lg hover:bg-orange-50 hover:text-[#FF6600] transition-colors duration-200">
                                <span className="material-symbols-outlined mr-3">summarize</span>
                                <span className="font-medium">Rapports</span>
                            </div>
                        </div>
                        <div className="absolute bottom-0 w-64 p-4 border-t border-gray-500">
                            <div className="flex items-center">
                                <img
                                    src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MzkyNDZ8MHwxfHNlYXJjaHwxfHx1c2VyfGVufDB8fHx8MTc1NjEyMDk5NHww&ixlib=rb-4.1.0&q=80&w=1080"
                                    alt="User"
                                    className="w-10 h-10 rounded-full"
                                />
                                <div className="ml-3">
                                    <p className="text-sm font-medium text-gray-700">Directeur</p>
                                    <p className="text-xs text-gray-500">admin@ecole.fr</p>
                                </div>
                            </div>
                        </div>
                    </nav>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Header */}
                    <header className="flex items-center justify-between h-16 px-6 border-b border-gray-500">
                        <h2 className="text-lg font-semibold text-base-content">Tableau de bord</h2>
                        <div className="flex items-center space-x-4">
                            <div className="relative mt-1">
                                <span className="material-symbols-outlined text-gray-500 hover:text-[#FF6600] transition-colors duration-200 cursor-pointer">
                                    notifications
                                </span>
                                <span className="absolute top-0 right-0 w-2 h-2 bg-[#FF6600] rounded-full"></span>
                            </div>
                            <span className="material-symbols-outlined text-gray-500 hover:text-[#FF6600] transition-colors duration-200 cursor-pointer">
                                settings
                            </span>
                            <label className="swap swap-rotate">
                                {/* this hidden checkbox controls the state */}
                                <input type="checkbox" onChange={handleToggle} checked={theme === "light" ? false : true} />

                                {/* sun icon */}
                                <svg
                                    className="swap-on h-6 w-6 fill-current"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
                                </svg>

                                {/* moon icon */}
                                <svg
                                    className="swap-off h-6 w-6 fill-current"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
                                </svg>
                            </label>
                        </div>
                    </header>

                    {/* Main Content */}
                    <main className="flex-1 overflow-y-auto p-6 ">
                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                            {/* Élèves inscrits */}
                            <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300 hover:shadow-md transition-shadow duration-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-base-content/70">Élèves inscrits</p>
                                        <p className="text-2xl font-semibold mt-1 text-base-content">458</p>
                                    </div>
                                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                                        <span className="material-symbols-outlined text-[#FF6600]">school</span>
                                    </div>
                                </div>
                                <div className="mt-4 text-xs text-green-600">
                                    <span className="material-symbols-outlined text-xs align-middle">trending_up</span>{" "}
                                    +12% depuis le mois dernier
                                </div>
                            </div>

                            {/* Enseignants */}
                            <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300 hover:shadow-md transition-shadow duration-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-base-content/70">Enseignants</p>
                                        <p className="text-2xl font-semibold mt-1 text-base-content">42</p>
                                    </div>
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                        <span className="material-symbols-outlined text-blue-600">person</span>
                                    </div>
                                </div>
                                <div className="mt-4 text-xs text-base-content/70">
                                    <span>Stable depuis le mois dernier</span>
                                </div>
                            </div>

                            {/* Paiements du jour */}
                            <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300 hover:shadow-md transition-shadow duration-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-base-content/70">Paiements du jour</p>
                                        <p className="text-2xl font-semibold mt-1 text-base-content">8 500 €</p>
                                    </div>
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                        <span className="material-symbols-outlined text-green-600">payments</span>
                                    </div>
                                </div>
                                <div className="mt-4 text-xs text-green-600">
                                    <span className="material-symbols-outlined text-xs align-middle">trending_up</span>{" "}
                                    +18% par rapport à hier
                                </div>
                            </div>

                            {/* Solde actuel */}
                            <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300 hover:shadow-md transition-shadow duration-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-base-content/70">Solde actuel</p>
                                        <p className="text-2xl font-semibold mt-1 text-base-content">45 320 €</p>
                                    </div>
                                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                        <span className="material-symbols-outlined text-purple-600">account_balance</span>
                                    </div>
                                </div>
                                <div className="mt-4 text-xs text-base-content/70">
                                    <span>Mis à jour aujourd'hui à 14:30</span>
                                </div>
                            </div>
                        </div>


                        {/* Charts */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                            {/* Recettes vs Dépenses */}
                            <div className="bg-base-100 text-base-content p-6 rounded-lg shadow-sm border border-base-300">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-semibold">Recettes vs Dépenses</h3>
                                    <div className="flex space-x-2 text-sm">
                                        <span className="inline-block w-3 h-3 bg-[#FF6600] rounded-full"></span>
                                        <span>Recettes</span>
                                        <span className="inline-block w-3 h-3 bg-gray-400 rounded-full ml-2"></span>
                                        <span>Dépenses</span>
                                    </div>
                                </div>
                                <div className="h-64">
                                    <Chart
                                        type="bar"
                                        height={250}
                                        series={[
                                            { name: "Recettes", data: [12500, 18200, 14800, 21500, 25600, 19200] },
                                            { name: "Dépenses", data: [8700, 10200, 9800, 12500, 15600, 13200] }
                                        ]}
                                        options={{
                                            chart: { toolbar: { show: false } },
                                            colors: ["#FF6600", "#A0AEC0"],
                                            plotOptions: {
                                                bar: { horizontal: false, columnWidth: "55%", borderRadius: 4 }
                                            },
                                            dataLabels: { enabled: false },
                                            xaxis: { categories: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"] }
                                        }}
                                    />
                                </div>
                            </div>


                            {/* Prévisions financières */}
                            <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-semibold text-base-content">Prévisions financières</h3>
                                    <div className="text-xs text-base-content/70">
                                        <span className="inline-block px-2 py-1 bg-base-200 rounded-full">
                                            Année académique
                                        </span>
                                    </div>
                                </div>
                                <div className="h-64">
                                    <Chart
                                        type="donut"
                                        height={250}
                                        series={[45, 25, 15, 10, 5]}
                                        options={{
                                            chart: { toolbar: { show: false } },
                                            colors: ["#FF6600", "#0694a2", "#1c64f2", "#7e3af2", "#e74694"],
                                            labels: [
                                                "Frais de scolarité",
                                                "Activités extrascolaires",
                                                "Subventions",
                                                "Dons",
                                                "Autres"
                                            ],
                                            dataLabels: { enabled: true },
                                            legend: {
                                                position: "bottom",
                                                labels: { colors: "var(--tw-prose-body)" } // texte adaptatif au thème
                                            }
                                        }}
                                    />
                                </div>
                            </div>

                        </div>

                        {/* Tables */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Inscriptions récentes */}
                            <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-semibold">Inscriptions récentes</h3>
                                    <button className="text-primary hover:text-primary-focus text-sm">Voir tout</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-base-300">
                                        <thead>
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-base-content/70 uppercase tracking-wider">
                                                    Nom
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-base-content/70 uppercase tracking-wider">
                                                    Classe
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-base-content/70 uppercase tracking-wider">
                                                    Date
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-base-content/70 uppercase tracking-wider">
                                                    Statut
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-base-300">
                                            <tr className="hover:bg-base-200">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content">Fatou</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">CM2</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">14/09/2023</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-success/20 text-success">Complète</span>
                                                </td>
                                            </tr>
                                            <tr className="hover:bg-base-200">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content">Ahmed Diop</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">CE1</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">12/09/2023</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-warning/20 text-warning">En attente</span>
                                                </td>
                                            </tr>
                                            <tr className="hover:bg-base-200">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content">Sophie Ndiaye</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">6ème</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">11/09/2023</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-success/20 text-success">Complète</span>
                                                </td>
                                            </tr>
                                            <tr className="hover:bg-base-200">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content">Ismaila Toure</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">3ème</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">10/09/2023</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-info/20 text-info">En cours</span>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Paiements en attente */}
                            <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-semibold text-base-content">Paiements en attente</h3>
                                    <button className="text-primary hover:text-primary-focus text-sm">Voir tout</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-base-300">
                                        <thead>
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-base-content/70 uppercase tracking-wider">
                                                    Élève
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-base-content/70 uppercase tracking-wider">
                                                    Classe
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-base-content/70 uppercase tracking-wider">
                                                    Montant
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-base-content/70 uppercase tracking-wider">
                                                    Échéance
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-base-300">
                                            <tr className="hover:bg-primary/10">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content">Djibril Fall</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">CM1</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-base-content">450 €</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-error">Hier</td>
                                            </tr>
                                            <tr className="hover:bg-primary/10">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content">Ousmane Kanoute</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">5ème</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-base-content">520 €</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-warning">Aujourd'hui</td>
                                            </tr>
                                            <tr className="hover:bg-primary/10">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content">Camille Ndiaye</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">Terminale</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-base-content">580 €</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">Demain</td>
                                            </tr>
                                            <tr className="hover:bg-primary/10">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content">Vicor Hugo</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">CE2</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-base-content">420 €</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-base-content/70">20/09/2023</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                    </main>
                </div>
            </div>
            {/* Inscripton des etudiants */}
            <div id="inscriptions" className="animate-fadeIn">
                <h2 className="text-2xl font-bold mb-6">Inscriptions des élèves</h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* FORMULAIRE */}
                    <div className="lg:col-span-2">
                        <div className="card bg-base-100 shadow-lg border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-lg">Formulaire d'inscription</h3>

                                <form>
                                    {/* Nom & Prénom */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text">Nom</span>
                                            </label>
                                            <input type="text" className="input input-bordered w-full" />
                                        </div>
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text">Prénom</span>
                                            </label>
                                            <input type="text" className="input input-bordered w-full" />
                                        </div>
                                    </div>

                                    {/* Date de naissance, Genre, Classe */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text">Date de naissance</span>
                                            </label>
                                            <input type="date" className="input input-bordered w-full" />
                                        </div>
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text">Genre</span>
                                            </label>
                                            <select className="select select-bordered w-full">
                                                <option>Sélectionner</option>
                                                <option>Féminin</option>
                                                <option>Masculin</option>
                                                <option>Autre</option>
                                            </select>
                                        </div>
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text">Classe</span>
                                            </label>
                                            <select className="select select-bordered w-full">
                                                <option>Sélectionner</option>
                                                <option>CP</option>
                                                <option>CE1</option>
                                                <option>CE2</option>
                                                <option>CM1</option>
                                                <option>CM2</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Adresse */}
                                    <div className="mb-4">
                                        <label className="label">
                                            <span className="label-text">Adresse</span>
                                        </label>
                                        <input type="text" placeholder="Rue" className="input input-bordered w-full mb-2" />
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <input type="text" placeholder="Code postal" className="input input-bordered w-full" />
                                            <input type="text" placeholder="Ville" className="input input-bordered w-full md:col-span-2" />
                                        </div>
                                    </div>

                                    {/* Parents */}
                                    <div className="divider">Informations des parents/tuteurs</div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <input type="text" placeholder="Nom du parent 1" className="input input-bordered w-full" />
                                        <input type="text" placeholder="Prénom du parent 1" className="input input-bordered w-full" />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <input type="email" placeholder="Email" className="input input-bordered w-full" />
                                        <input type="tel" placeholder="Téléphone" className="input input-bordered w-full" />
                                    </div>

                                    <button type="button" className="btn btn-link text-primary mb-4">
                                        + Ajouter un autre parent/tuteur
                                    </button>

                                    {/* Documents */}
                                    <div className="divider">Documents requis</div>
                                    <div className="form-control mb-4 ">
                                        <label className="cursor-pointer label">
                                            <input type="checkbox" className="checkbox checkbox-primary" />
                                            <span className="label-text ml-2">Livret de famille</span>
                                        </label>

                                        <label className="cursor-pointer label">
                                            <input type="checkbox" className="checkbox checkbox-primary" />
                                            <span className="label-text ml-2">Carnet de santé (vaccinations)</span>
                                        </label>
                                        <label className="cursor-pointer label">
                                            <input type="checkbox" className="checkbox checkbox-primary" />
                                            <span className="label-text ml-2">Photo d'identité</span>
                                        </label>
                                        <label className="cursor-pointer label">
                                            <input type="checkbox" className="checkbox checkbox-primary" />
                                            <span className="label-text ml-2">Certificat de radiation</span>
                                        </label>
                                    </div>

                                    {/* Upload */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text">Joindre des documents</span>
                                        </label>
                                        <input type="file" className="file-input file-input-bordered w-full" multiple />
                                    </div>

                                    {/* Actions */}
                                    <div className="flex justify-end gap-3 mt-6">
                                        <button type="button" className="btn btn-outline">
                                            Enregistrer comme brouillon
                                        </button>
                                        <button type="submit" className="btn btn-primary">
                                            Soumettre l'inscription
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* STATUT */}
                    <div>
                        <div className="card bg-base-100 shadow-lg border border-base-300 mb-6">
                            <div className="card-body">
                                <h3 className="card-title text-lg">Statut des inscriptions</h3>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-sm">
                                            <span>En attente</span>
                                            <span>12</span>
                                        </div>
                                        <progress className="progress progress-info w-full" value="20" max="100"></progress>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm">
                                            <span>Documents incomplets</span>
                                            <span>8</span>
                                        </div>
                                        <progress className="progress progress-warning w-full" value="13" max="100"></progress>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm">
                                            <span>Validées</span>
                                            <span>42</span>
                                        </div>
                                        <progress className="progress progress-success w-full" value="80" max="100"></progress>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div >
    )
}

export default Component;