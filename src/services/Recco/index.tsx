export class ReccoBeats{
    baseUrl:string;
    apiKey:string;
    constructor(baseUrl:string){
        this.baseUrl = baseUrl
        this.apiKey = 'key';
    }

    async getRecommendations(track:string){
        const result = await fetch(`${this.baseUrl}/track/recommendation?trackName=${track}`);
        const resp = await result.json();
        return resp;
    }

    async getTrackAudioFeature(reccobeats_id:string){
        const result = await fetch(`${this.baseUrl}/track/${reccobeats_id}/audio-features`);
        const resp = await result.json();
        return resp;
    }

}

export const lastFM = new ReccoBeats(import.meta.env.VITE_RECCO_BEATS)