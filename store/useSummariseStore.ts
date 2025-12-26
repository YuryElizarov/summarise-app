import {create} from 'zustand'
import {SummariseApi} from "@/api/summarise";
import {ISummarise} from "@/store/types";


interface SummariseState {
  loading: boolean,
  error: string | null
  createdSummarise: ISummarise | null

  // Actions
  postCreate: (url: string) => Promise<void>
  clear: () => void
}

export const useSummariseStore = create<SummariseState>()((set, get) => ({
    createdSummarise: null,
    loading: false,
    error: null,

    postCreate: async (url: string) => {
      set({loading: true, error: null})
      const [data, error] = await SummariseApi.postCreate({url})
      if (error) {
        set({error: error.message})
      } else if (data) {
        set({createdSummarise: data})
      }
    },
    clear: () => set({loading: false, error: null, createdSummarise: null}),
  })
)
