import type {ApiResponse} from '@devconnect/shared';
export const BASE=import.meta.env.VITE_API_URL||'http://localhost:4000';
export async function api<T=any>(path:string,method='GET',body?:unknown):Promise<T>{const response=await fetch(BASE+'/api'+path,{method,credentials:'include',headers:body instanceof FormData?{}:{'Content-Type':'application/json'},body:body instanceof FormData?body:body===undefined?undefined:JSON.stringify(body)});const result:ApiResponse<T>=await response.json();if(!response.ok||!result.success)throw Error(result.message);return result.data;}
export function pages(total:number){return Math.max(1,Math.ceil(total/12));}
