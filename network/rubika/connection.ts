import * as crypto from "crypto";
import * as axios from "axios";
import { Encryption } from "../../encryption/rubika/enc";

export class Network{
    auth: string;
    key: string;
    privateKeyBuffer: Buffer<ArrayBuffer>;
    pkey: crypto.KeyObject;
    pemKey?: string | Buffer;
    enc: Encryption;
    newAuth: string;
    api: string;

    constructor(
        AuthToken: string,
        PrivateKey: string
    ){
        this.auth = String(AuthToken);
        this.key = String(PrivateKey);

        this.privateKeyBuffer = Buffer.from(this.key, 'base64');
        this.pkey = crypto.createPrivateKey({
                key: this.privateKeyBuffer,
                format: 'der',
                type: 'pkcs8'
            });
        
        this.pemKey = this.pkey.export({
            type: 'pkcs1',
            format: 'pem'
        }).toString();
        
        this.enc = new Encryption(this.auth, this.pemKey);

        this.newAuth = this.enc.changeAuthType(this.auth);
        this.api = "https://messengerg2c2.iranlms.ir";
    }

    async create(input: any, method: string, callback: (data: any) => void){
        const data = JSON.stringify({
            input: input,
            method: method,
            client: {
                app_name: "Main",
                app_version: "3.5.7",
                lang_code: "fa",
                package: "app.rbmain.a",
                temp_code: "27",
                platform: "Android"
            }
        });

        const enc_data = this.enc.encrypt(data);
        const sign = this.enc.makeSignFromData(enc_data);

        const netData = JSON.stringify({
            api_version: "6",
            auth: this.newAuth,
            sign: sign,
            data_enc: enc_data
        });

        await axios.post(this.api, netData, {
            headers: {
                "Content-Type": "application/json",
                "User-Agent": "axios/1.7.8"
            }
        }).then(async (resp) => {
            if (typeof resp.data == 'string'){
                let dec = this.enc.decrypt(JSON.parse(resp.data));
                return callback(JSON.parse((dec ?? {} )['data_enc']));
            }
        })
    }
}