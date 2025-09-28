import { StateCreator } from "zustand"
import { ResultsData } from "../types"
import { URLSliceType } from "./urlSlice"

export type FavoriteSliceType = {
    history: ResultsData[]
    success: boolean
    error: boolean
    validIfExist: (data: ResultsData) => boolean
    setFavorite: (data: ResultsData) => void
    loadFromStorage: () => void
    deleteResult: (id: number) => void
}


export const createFavoriteSlice: StateCreator<FavoriteSliceType & URLSliceType, [], [], FavoriteSliceType> = (set, get) => ({

    history: [],
    success: false,
    error: false,
    validIfExist: (data) => {
        return get().history.some(item => item.data.attributes.times_submitted === data.data.attributes.times_submitted)
    },
    setFavorite: (data) => {
        if (get().validIfExist(data)) {
            set({
                error: true
            })
            setTimeout(() => {
                set({
                    error: false
                })
            }, 1500);
        } else {
            set((state) => ({
                history: [...state.history, data]
            })),
                set({
                    success: true
                })
            setTimeout(() => {
                set({
                    success: false
                })
            }, 1500);
        }
        localStorage.setItem('Historial', JSON.stringify(get().history))
    },
    loadFromStorage: () => {
        const recoveryStorage = localStorage.getItem('Historial')
        if (recoveryStorage) {
            set({
                history: JSON.parse(recoveryStorage)
            })
        }
    },
    deleteResult: (id) => {
        set((state) => ({
            history: state.history.filter((result) => result.data.attributes.times_submitted != id),
        }))
        localStorage.setItem('Historial', JSON.stringify(get().history))
    }
})