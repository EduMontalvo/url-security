import { create } from 'zustand'
import { createURLSlice, URLSliceType } from './urlSlice'
import { devtools } from 'zustand/middleware'
import { createFavoriteSlice, FavoriteSliceType } from './historySlice'

export const useAppStore = create<URLSliceType & FavoriteSliceType>()(devtools ((...a) => ({
    ...createURLSlice(...a),
    ...createFavoriteSlice(...a)
})))