import  { publicApi } from "@/config/axios";
import { type TLoginRequest } from "@/type";


export const authService = {
  login: async (payload: TLoginRequest) => {
    const res = await publicApi.post("/users/login", payload);
    return res.data;
  },
  
};
