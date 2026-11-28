function SearchBar(){
    return(
        <form action="">
            <input 
            type="text" 
            placeholder="Search my jpop playlist..."
            className="border-2 px-10 justify-baseline py-1 rounded-lg mr-2 border-muted"/>
            <button type="submit">Search</button>
        </form>
    )

}

export default SearchBar