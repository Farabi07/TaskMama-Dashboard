import axios from "axios";
 
const baseApi = axios.create({
  baseURL: "https://api.taskmama.app/",
});
 
export default baseApi;