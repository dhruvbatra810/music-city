type DeezerArtist = {
    id: number
    name: string
    picture_medium: string
}

type DeezerSearchResponse = {
    data: DeezerArtist[]
}

export class Dezzer {
    baseUrl: string;
    constructor(baseUrl: string) {
        this.baseUrl = baseUrl
    }

    async searchArtistImage(artistName: string): Promise<string | null> {
        try {
            const result = await fetch(`${this.baseUrl}/search/artist?q=${encodeURIComponent(artistName)}`)
            const resp: DeezerSearchResponse = await result.json()
            return resp.data[0]?.picture_medium ?? null
        } catch {
            return null
        }
    }

    async getAlbumDetails(album_id: string) {
        const result = await fetch(`${this.baseUrl}/album/${album_id}`)
        return result.json()
    }

    async getArtistDetails(artist_id: string) {
        const result = await fetch(`${this.baseUrl}/artist/${artist_id}`)
        return result.json()
    }
}

export const dezzer = new Dezzer('/deezer-api')