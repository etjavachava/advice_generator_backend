import axios from "axios";
import 'dotenv/config';
import express, { Request } from "express"



export interface Quote{
  id:number;
  tags:string[]
  originator:{
    id:number
    name:string;
    url:string;
  }
  content:string;
}


export const getQoute=async ():Promise<Quote>=> {
	try {
    const options = {
  method: 'GET',
  url: 'https://quotes15.p.rapidapi.com/quotes/random/',
  params: {
    language_code: 'en'
  },
  headers: {
    'x-rapidapi-key':process.env.API_KEY,
    'x-rapidapi-host': process.env.API_HOST
  }
};
		const response = await axios.request<Quote>(options);
    const data=response.data
		console.log(data)
    return data
    
	} catch (error) {
		console.error(error);
    throw(error);
	}
}

