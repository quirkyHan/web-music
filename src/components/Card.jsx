import songs from "../jpops.json"
import { Heart } from "lucide-react"

function Card({query = ""}) {
        const filteredSongs = songs.filter((data) =>
        data.title.toLowerCase().includes(query.toLowerCase()) ||
        data.artist.toLowerCase().includes(query.toLowerCase())
    )
    return (
        <div id="container" className="px-8 py-8">
            <div id="card-wrap" className="grid grid-cols-4 mx-auto max-w-7xl gap-3">
                {filteredSongs.map((data) => (
                    <div
                        key={data.id}
                        className="flex flex-col gap-3 min-w-0 p-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 transition-colors relative"
                    >
                        <div className="absolute right-1 bg-black p-2 rounded-full hover: cursor-pointer"><Heart className="hover:fill-red-700 hover:text-red-700 hover:transition-colors"/></div>
                        <img
                            src={data.coverUrl}
                            alt={data.title}
                            className="w-full aspect-square object-cover rounded-md"
                        />
                        <div className="flex flex-col gap-0.5 min-w-0">
                            <h1 className="truncate text-base font-semibold text-white">
                                {data.title}
                            </h1>
                            <p className="truncate text-sm text-neutral-300">
                                {data.artist}
                            </p>
                            <p className="truncate text-xs text-neutral-500">
                                {data.album}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Card