import { NavLink } from 'react-router-dom'

function Header() {
    return (
        <header className="flex items-center justify-between px-6 h-16 bg-neutral-950 border-b border-neutral-800">
            <div className="flex items-center gap-2">
                <span className="text-white font-semibold">
                    Rick <span className="text-green-500">&</span> Morty
                </span>
            </div>

            <nav className="flex items-center gap-6">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `flex items-center gap-1.5 text-sm ${
                            isActive
                                ? 'px-4 py-2 rounded-full bg-green-500/10 text-green-500 font-medium'
                                : 'text-neutral-400 hover:text-white'}`
                    }>Personagens
                </NavLink>

                <NavLink
                    to="/episodios"
                    className={({ isActive }) =>
                        `flex items-center gap-1.5 text-sm ${
                            isActive
                                ? 'px-4 py-2 rounded-full bg-green-500/10 text-green-500 font-medium'
                                : 'text-neutral-400 hover:text-white'}`
                    }>Episódios
                </NavLink>

                <NavLink
                    to="/localizacoes"
                    className={({ isActive }) =>
                        `flex items-center gap-1.5 text-sm ${
                            isActive
                                ? 'px-4 py-2 rounded-full bg-green-500/10 text-green-500 font-medium'
                                : 'text-neutral-400 hover:text-white'}`
                    }>Localizações
                </NavLink>
            </nav>
        </header>
    )
}

export default Header