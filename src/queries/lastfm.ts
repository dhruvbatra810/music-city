import { lastFM, type ArtistMethod, type Period, type UserMethod } from "@/services/lastfm";
import { useQueries, useQuery, type UseQueryOptions } from "@tanstack/react-query";
import type { ArtistEnrichedData, TopTracksResponse } from "@/types";
import { dezzer } from "@/services/Dezzer";
import { extractDominantColor, hashColor } from "@/utils/colorExtract";


export const useGetUserInfo = (method:UserMethod, user:string, period:Period, limit=50, page=1, options?: Partial<UseQueryOptions<TopTracksResponse>>) => useQuery<TopTracksResponse>({
    queryKey: ['useGetUserInfo', method, user, period, limit, page],
    queryFn: () => lastFM.getUserInfo(method, user, period, limit, page),
    ...options,
})

export const useGetArtistInfo = (method:ArtistMethod, user:string, artist:string) => useQuery({
    queryKey: ['useGetArtistInfo',method, user, artist],
    queryFn: () => lastFM.getArtistInfo(method, user, artist),
})

export const useGetArtistsData = (artists: string[]) =>
    useQueries({
        queries: artists.map((artist, index) => ({
            queryKey: ['artistData', artist],
            queryFn: async (): Promise<ArtistEnrichedData> => {
                await new Promise(r => setTimeout(r, index * 200)) // ~5 req/sec for Last.fm limit
                const [tagsResult, deezerResult] = await Promise.allSettled([
                    lastFM.getArtistTopTags(artist),
                    dezzer.searchArtistImage(artist),
                ])
                const genre = tagsResult.status === 'fulfilled'
                    ? (tagsResult.value.toptags?.tag[0]?.name ?? 'Unknown')
                    : 'Unknown'
                const imageUrl = deezerResult.status === 'fulfilled' ? deezerResult.value : null
                const color = imageUrl
                    ? await extractDominantColor(imageUrl)
                    : hashColor(artist)
                return { name: artist, genre, color }
            },
            staleTime: Infinity,
            enabled: artists.length > 0,
        }))
    })