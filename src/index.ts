export type ServiceType = "Tarot" | "Ritual" | "Consulta de Producto";
export type Status = "pending" | "completed";

export interface Appointment {
  id: string;
  clientName: string;
  clientPhone: string;
  date: string;
  time: string;
  serviceType: ServiceType;
  notes: string;
  status: Status;
}

export interface Order {
  id: string;
  clientName: string;
  clientPhone: string;
  clientAddress: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  status: Status;
  deliveryDate: string;
  notes: string;
}
