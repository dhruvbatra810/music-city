import type { StrcutureType } from "@/types";
import { create } from "zustand";



interface StoreState{
    data: StrcutureType[]
    setData: (data: StrcutureType[]) => void
}
export const useStore = create<StoreState>((set)=>({
    data:[],
    setData: (data) => set({ data }),
}))