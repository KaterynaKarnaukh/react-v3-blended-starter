import axios from "axios";
import type {Photo} from "../types/photo"

axios.defaults.baseURL = import.meta.env.VITE_PEXELS_API_URL;
axios.defaults.headers.common["Authorization"] = import.meta.env.VITE_PEXELS_API_KEY;
axios.defaults.params = {
  orientation: "landscape",
};
interface ResponsPexels {
  photos: Photo[]
}
export const getPhotos = async (query: string): Promise<Photo[]> => {

  const response = await axios.get<ResponsPexels>(`search?query=${query}`);
  console.log(response.data);
  

  return response.data.photos;
};

