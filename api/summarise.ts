import {axiosInstance, handle} from "@/api/index";
import {ISummarise} from "@/store/types";

const basePath = ''

export const SummariseApi = {

  postCreate: (data: { url: string }) =>
    handle<ISummarise>(
      axiosInstance.post(`${basePath}/create`, data)
    ),

  getLastItem: () =>
    handle<ISummarise | null>(
      axiosInstance.get(`${basePath}/items/latest`)
    ),

  getAllItems: () =>
    handle<ISummarise[]>(
      axiosInstance.get(`${basePath}/get-all-items`)
    ),

  getItemById: (id: number | string) =>
    handle<ISummarise | null>(
      axiosInstance.get(`${basePath}/items/${id}`)
    ),
};
