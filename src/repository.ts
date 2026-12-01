import type { Vehicle, VehicleRepository } from './types';
import {company} from './config';

export const PRODUCTS_URL = 'https://api.lbcodeworks.com.ar/api/public/belle-motors/products';
type RecordValue = Record<string, unknown>;
const object = (v:unknown):RecordValue => v !== null && typeof v === 'object' && !Array.isArray(v) ? v as RecordValue : {};
const string = (v:unknown) => typeof v === 'string' ? v : '';
const number = (v:unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : undefined;
export function imageUrl(value:unknown):string {
  const raw=string(value);
  try { const url=new URL(raw); return url.protocol==='https:' ? url.href : ''; } catch { return ''; }
}
// Optimize remote Cloudinary delivery without changing or copying the stored image.
export function displayImage(url:string,width=1280):string {
  try {const u=new URL(url);if(u.hostname==='res.cloudinary.com'&&u.pathname.includes('/image/upload/'))
    return url.replace('/image/upload/',`/image/upload/f_auto,q_auto,c_limit,w_${width}/`);}catch{}
  return url;
}
export function mapProduct(value:unknown):Vehicle {
  const p=object(value), d=object(p.vehicleDetails);
  const equipment=d.equipment??p.equipment;
  const images=(Array.isArray(p.images)?p.images:[]).map(object)
    .sort((a,b)=>(number(a.order)??0)-(number(b.order)??0));
  const cover=images.find(i=>i.isCover===true);
  const ordered=cover?[cover,...images.filter(i=>i!==cover)]:images;
  const photos=[...new Set(ordered.map(i=>imageUrl(i.url)).filter(Boolean))];
  if(!photos.length){const fallback=imageUrl(object(p.coverImage).url);if(fallback)photos.push(fallback);}
  const brand=string(d.brand), name=string(p.name);
  return {id:string(p.id)||string(p._id),slug:string(p.slug),brand:brand||'Belle Motors',
    model:string(d.model)||name,version:string(d.version)||undefined,
    fuel:string(d.fuelType),engine:string(d.engine),drive:string(d.drive),power:string(d.power),
    year:number(d.year),mileage:number(d.kms),mileageUnit:'km',
    transmission:string(d.transmission)||undefined,color:string(d.color)||undefined,
    description:string(p.description),equipment:Array.isArray(equipment)?equipment.map(string).filter(Boolean):[],price:number(p.salePrice)||null,
    currency:p.currency==='ARS'?'ARS':'USD',status:p.status==='sold'?'sold':'confirm',
    sourceUrl:'',sourceDate:string(p.createdAt),photos};
}
export async function fetchVehicles():Promise<Vehicle[]> {
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),20000);
  try {
    const response=await fetch(PRODUCTS_URL,{signal:controller.signal,cache:'no-store',credentials:'omit'});
    if(!response.ok)throw new Error(`No se pudo consultar el stock (${response.status}).`);
    const data=object(await response.json());
    if(!Array.isArray(data.products))throw new Error('Respuesta de catálogo inválida.');
    const business=object(data.business);
    if(business.slug!=='belle-motors')throw new Error('El catálogo no corresponde a Belle Motors.');
    const logo=imageUrl(business.logoUrl);if(logo)company.logo=logo;
    return data.products.map(mapProduct).filter(v=>v.id&&v.slug);
  }finally{clearTimeout(timer);}
}
export const vehicleRepository:VehicleRepository = {
  list:fetchVehicles,
  async find(slug){return (await fetchVehicles()).find(v=>v.slug===slug);}
};
