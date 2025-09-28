import { StateCreator } from "zustand"
import { ConsultaGET, SearchID } from "../services/URLService"
import { DataList, ResultsData } from "../types"


export type URLSliceType = {
    dataID: DataList
    resultsDataFetch: ResultsData
    hasID: boolean
    fetchID: (url: string) => Promise<void>
    fetchReports: (id: string) => Promise<void>
    setID: (valor: boolean) => void
}

export const createURLSlice: StateCreator<URLSliceType> = (set) => ({
    dataID: {
        data: {
            id: ''
        }
    },
    resultsDataFetch: {} as ResultsData,
    hasID: false,
    fetchID: async (url) => {
        const dataID = await SearchID(url)
        if (dataID) {
            set({
                dataID
            })
        }
    },
    fetchReports: async (id) => {
        const resultsDataFetch = await ConsultaGET(id)
        set({
            resultsDataFetch
        })
    },
    setID: (hasID) => {
        set({
            hasID
        })
    },

}) 