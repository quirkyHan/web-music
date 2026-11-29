import { NavLink } from 'react-router-dom'
import SearchBar from './Search.jsx'

function Navbar({query, setQuery}) {
    return (
        <nav>
            <div className="flex items-center justify-between gap-4 py-3 mx-auto max-w-7xl">
                <div id="logo" className="flex gap-8">
                    <NavLink to="/" className="text-xl font-bold">
                        MyMusic
                    </NavLink>

                    <SearchBar query={query} setQuery={setQuery} />
                </div>

                <div id="nav-content" className="flex items-center gap-4">
                    <NavLink to="/favorite">
                        Favorite
                    </NavLink>
                </div>
            </div>
        </nav>
    )
}

export default Navbar