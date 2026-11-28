import SearchBar from './Search.jsx'

function Navbar (){
    return (
        <nav className="flex gap-4 px-8 py-2 justify-between items-center bg-bg-shade">
            <div id="logo">
                <h1>Playlist Wibu</h1>
            </div>
            <div id="search-bar">
               <SearchBar/>
            </div>
            <div id="nav-content" className="flex gap-1">
                <p>Favourites</p>
                <p>💖</p>
            </div>
        </nav>
    )
}

export default Navbar