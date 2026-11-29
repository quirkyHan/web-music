import { useState } from 'react'

function SearchBar( {query, setQuery} ) {
    
    return (
        <form className="flex items-center gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search my jpop playlist..."
                className="w-64 px-4 py-1 rounded-lg bg-neutral-900 text-white placeholder-neutral-500 outline-none"
            />
            <button
                type="button"
                className="px-4 py-1 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800"
            >
                Search
            </button>
        </form>
    )
}

export default SearchBar