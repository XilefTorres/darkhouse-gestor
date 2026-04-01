import type { Appointment, Order } from "../index";

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "1",
    clientName: "Luna Sangrienta",
    clientPhone: "600-111-222",
    date: "2023-12-01",
    time: "10:00",
    serviceType: "Tarot",
    notes:
      "La cliente atraviesa una ruptura sentimental y busca guía sobre su futuro laboral. Prefiere mazo de Marsella.",
    status: "pending",
  },
  {
    id: "2",
    clientName: "Sol de Invierno",
    clientPhone: "600-333-444",
    date: "2023-12-02",
    time: "16:30",
    serviceType: "Ritual",
    notes:
      "Limpieza energética de hogar. Indicarle que debe tener flores blancas y sahumerio de copal listo.",
    status: "pending",
  },
  {
    id: "3",
    clientName: "Estrella Fugaz",
    clientPhone: "600-555-666",
    date: "2023-11-20",
    time: "09:00",
    serviceType: "Consulta de Producto",
    notes:
      "Consulta sobre el uso del aceite de protección en niños. Se le recomendó diluir en aceite vehicular.",
    status: "completed",
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "o1",
    clientName: "Amatista Violeta",
    clientPhone: "611-999-888",
    clientAddress: "Calle de la Magia 12, Piso 3B, Madrid",
    productName: "Vela de Intención Abundancia",
    quantity: 3,
    totalPrice: 45,
    status: "pending",
    deliveryDate: "2023-12-05",
    notes: "Empacar para regalo. Es para un cumpleaños el día 6.",
  },
  {
    id: "o2",
    clientName: "Grimorio Arcano",
    clientPhone: "622-777-666",
    clientAddress: "Av. Del Oráculo 45, Valencia",
    productName: "Incienso de Sándalo Sagrado",
    quantity: 1,
    totalPrice: 12,
    status: "completed",
    deliveryDate: "2023-11-25",
    notes: "Entrega en portería. El cliente ya pagó por Bizum.",
  },
];
