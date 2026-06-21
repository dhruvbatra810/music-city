export type UserMethod =  'user.gettopartists' | 'user.gettoptracks' | 'user.gettopalbums' | 'user.getrecenttracks'
export type ArtistMethod = 'artist.gettoptags' | 'artist.getInfo'
export type Period = 'overall' | '7day' | '1month' | '3month' | '6month' | '12month'

import type { TopTracksResponse, TopTagsResponse } from '@/types'

export class LastFm{
    baseUrl:string;
    apiKey:string;
    constructor(baseUrl:string, apiKey:string){
        this.baseUrl = baseUrl
        this.apiKey = apiKey;
    }

    async getUserInfo(method:UserMethod, user:string, period:Period, limit=50, page=1): Promise<TopTracksResponse>{
        const result = await fetch(`${this.baseUrl}?method=${method}&user=${user}&period=${period}&limit=${limit}&page=${page}&api_key=${this.apiKey}&format=json`);
        const resp = await result.json();
        return resp;
    }

    async getArtistInfo(method:ArtistMethod, user:string, artist:string){
        const result = await fetch(`${this.baseUrl}?method=${method}&user=${user}&artist=${artist}&api_key=${this.apiKey}&format=json`);
        const resp = await result.json();
        return resp;
    }

    async getArtistTopTags(artist: string): Promise<TopTagsResponse> {
        const result = await fetch(`${this.baseUrl}?method=artist.gettoptags&artist=${encodeURIComponent(artist)}&api_key=${this.apiKey}&format=json`)
        return result.json()
    }
}

export const lastFM = new LastFm(import.meta.env.VITE_LASTFM_BASE_URL, import.meta.env.VITE_LASTFM_API_KEY)