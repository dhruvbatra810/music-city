export type LastFmTrack = {
    name: string
    artist: { name: string }
    playcount: string
}

export type TopTracksResponse = {
    toptracks: {
        track: LastFmTrack[]
    }
}

export type TopTagsResponse = {
    toptags: {
        tag: { name: string; count: number }[]
    }
}

export type ArtistEnrichedData = {
    name: string
    genre: string
    color: string
}

export type SongType = {
    name: string
    album: string
    playCount: number
    hoursListened: number
}

export type ArtistType = {
    name: string
    placount: number
    color: string
    songs: SongType[]
}

export type StrcutureType = {
    genre:string
    artist: ArtistType[]
}