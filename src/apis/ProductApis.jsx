import { axiosInstance } from "../config/AxiosInstance";

 export const fatchPrpduct = async () => {
    try {
      let res = await axiosInstance.get("/product");
      if (res) {
        return res.data
      }
    } catch (error) {
      console.log("This is error", error);
    }
  };