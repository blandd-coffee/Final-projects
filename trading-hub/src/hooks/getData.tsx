import axios, { type AxiosResponse } from "axios";

export async function GetData(URL: string) {
    try {
        const res: AxiosResponse = await axios.get(URL);
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
