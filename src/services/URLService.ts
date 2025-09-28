import axios from "axios";
import { TypeIDSchema, TypeReportsSchema } from "../schema/report-schema";


//? Consulta id del analisis para identificar 
//! QUEDARA PENDIENTE OTRO SERVICIO DE CONSULTA DE API POR PROBLEMAS DE CORS 

export async function SearchID(url: string) {

    const encodedParams = new URLSearchParams();

    encodedParams.set('url', url);

    const optionsPOST = {
        method: 'POST',
        url: `https://www.virustotal.com/api/v3/urls`,
        headers: {
            accept: 'application/json',
            'x-apikey': import.meta.env.VITE_API_KEY,
            'content-type': 'application/x-www-form-urlencoded'
        },
        data: encodedParams,
    };

    try {
        const { data } = await axios(optionsPOST)
        const response = TypeIDSchema.safeParse(data)

        if (response.success) {
            return response.data
        }
        console.log(response.data);

    } catch (error) {
        console.error('se detector un  error en la consulta a la api por el id ' + error);
    }


}


//? ConsultaResultado del analisis


export async function ConsultaGET(id: string) {
    const optionsGET = {
        method: 'GET',
        url: `https://www.virustotal.com/api/v3/urls/${id}`,
        headers: {
            accept: 'application/json',
            'x-apikey': import.meta.env.VITE_API_KEY
        }
    };
    try {
        const { data } = await axios(optionsGET);
        const response = TypeReportsSchema.safeParse(data)
        if (response.success) {
            return response.data
        }
    } catch (error) {
        console.log('se encontro el siguiente error' + error);
    }
}


export const isValidURL = (url: string) => {
    const urlToLowerCase = url.toLowerCase().trim();
    const regex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})*\.com$/;
    return regex.test(urlToLowerCase);
}

export const changeUTC = (utcNumber: number) => {
    let date = new Date(utcNumber * 1000);
    return date.toUTCString()
}