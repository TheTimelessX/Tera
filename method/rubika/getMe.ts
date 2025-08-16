import { Network } from "../../network/rubika/connection"

export async function getMe(auth: string, privateKey: string, callback: (data: any) => void){
    return await new Network(auth, privateKey).create({}, "getMe", async (d) => {callback(d);})
}