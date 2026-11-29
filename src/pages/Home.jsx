import {useState} from "react"
import Navbar from "../components/Navbar.jsx"
import songs from "../jpops.json"
import Card from "../components/Card.jsx"

export function Home({query}){
    return(
        <Card query={query}/>
    )
}

export default Home