import { useQuery } from "@tanstack/react-query";
import { fatchPrpduct } from "../apis/ProductApis";
export const  getProductApiHook = () =>{
    return useQuery({
        queryKey:["product"],
        queryFn: fatchPrpduct,
         staleTime : Infinity,
    })
}