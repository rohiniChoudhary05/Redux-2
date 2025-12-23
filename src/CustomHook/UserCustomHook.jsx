import { useQuery } from "@tanstack/react-query";
import { fatchUser } from "../apis/UsersApis";

export const getUserApisHook = () =>{
    return useQuery({
        queryKey:["users"],
        queryFn:  fatchUser,
        staleTime : Infinity,
    })
}