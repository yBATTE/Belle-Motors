export interface ConsignmentInquiry { name:string; phone:string; brand:string; model:string; year:string; mileage:string; message:string; }
export function prepareInquiry(data:ConsignmentInquiry) {
  return `Hola Belle Motors, quiero consultar por una consignación.\nNombre: ${data.name}\nTeléfono: ${data.phone}\nVehículo: ${data.brand} ${data.model}\nAño: ${data.year}\nKilometraje: ${data.mileage} km\n${data.message}`;
}
