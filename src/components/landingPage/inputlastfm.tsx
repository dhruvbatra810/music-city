import { useGetArtistsData, useGetUserInfo } from "@/queries/lastfm"
import { useStore } from "@/store"
import type { ArtistEnrichedData, LastFmTrack, StrcutureType } from "@/types"
import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router"

function buildCityData(
    tracks: LastFmTrack[],
    artistMap: Map<string, ArtistEnrichedData>
): StrcutureType[] {
    const tracksByArtist = new Map<string, LastFmTrack[]>()
    for (const track of tracks) {
        const name = track.artist.name
        if (!tracksByArtist.has(name)) tracksByArtist.set(name, [])
        tracksByArtist.get(name)!.push(track)
    }

    const genreMap = new Map<string, StrcutureType['artist']>()
    for (const [artistName, artistTracks] of tracksByArtist) {
        const enriched = artistMap.get(artistName) ?? { name: artistName, genre: 'Unknown', color: '#8B7355' }
        const artist = {
            name: artistName,
            placount: artistTracks.reduce((sum, t) => sum + parseInt(t.playcount), 0),
            color: enriched.color,
            songs: artistTracks.map(t => ({
                name: t.name,
                album: '',
                playCount: parseInt(t.playcount),
                hoursListened: Math.round(parseInt(t.playcount) * 3.5 / 60),
            }))
        }
        if (!genreMap.has(enriched.genre)) genreMap.set(enriched.genre, [])
        genreMap.get(enriched.genre)!.push(artist)
    }

    return [...genreMap.entries()].map(([genre, artist]) => ({ genre, artist }))
}

const FetchAndLoad = ({ userName }: { userName: string }) => {
    const setData = useStore(s => s.setData)
    const navigate = useNavigate();

    const { data: tracksData, isLoading: tracksLoading } = useGetUserInfo(
        "user.gettoptracks", userName, 'overall', 50, 1, { enabled: !!userName }
    )

    const tracks = tracksData?.toptracks.track ?? []
    const uniqueArtists = useMemo(
        () => [...new Set(tracks.map(t => t.artist.name))],
        [tracks]
    )

    const artistResults = useGetArtistsData(uniqueArtists)
    const loadedCount = artistResults.filter(r => r.isSuccess).length
    const allDone = uniqueArtists.length > 0 && loadedCount === uniqueArtists.length

    useEffect(() => {
        if (!allDone) return
        const artistMap = new Map<string, ArtistEnrichedData>()
        artistResults.forEach((result, i) => {
            if (result.data) artistMap.set(uniqueArtists[i], result.data)
        })
        const cityData = buildCityData(tracks, artistMap)
        console.log('cityData',cityData)
        setData(cityData)
        navigate('/mycity')
    }, [allDone])

    if (tracksLoading) return <div>Fetching tracks...</div>
    if (!allDone && uniqueArtists.length > 0) return (
        <div>Building city... {loadedCount}/{uniqueArtists.length} artists</div>
    )
    return <div>City ready!</div>
}

export default function LastFm() {
    const [userName, setUserName] = useState('')
    const handleSubmit = (e: any) => {
        e.preventDefault()
        const formdata = new FormData(e.target)
        setUserName((formdata.get("username") as string) ?? "")
    }
    return <form onSubmit={handleSubmit} className="flex items-center justify-center outline-popover w-full gap-4 p-2">
        <input name="username" placeholder="eg: papersun" className="h-5 rounded-full p-4 outline outline-popover-foreground border border-popover-foreground" />
        <button className="rounded-full w-fit px-3 py-2 font-bold text-parchment bg-popover-foreground">Build my city</button>
        {userName && <FetchAndLoad userName={userName} />}
    </form>
}
