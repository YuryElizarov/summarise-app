import axios, {AxiosInstance, AxiosResponse} from "axios";

const apiUrl = " http://127.0.0.1:8000";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: apiUrl,
});

export const handle = async <T>(
  promise: Promise<AxiosResponse<T>>
): Promise<[T | undefined, any]> => {
  try {
    const res = await promise;
    return [res.data, undefined];
  } catch (err: any) {
    return [undefined, err?.response?.data || err?.response || err];
  }
};


export {axiosInstance, apiUrl}
