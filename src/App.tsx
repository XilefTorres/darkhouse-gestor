import { useEffect, useState } from "react";
import "./App.css";
import type { Appointment, Order, Status } from "./index";

function App() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_DATABASE_URL;

  // Navigation and Filter states
  const [activeTab, setActiveTab] = useState<"appointments" | "orders">(
    "appointments",
  );
  const [filterStatus, setFilterStatus] = useState<Status>("pending");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [apptsRes, ordersRes] = await Promise.all([
          fetch(`${API_URL}/appointments`),
          fetch(`${API_URL}/orders`),
        ]);

        const apptsData = await apptsRes.json();
        const ordersData = await ordersRes.json();

        setAppointments(apptsData);
        setOrders(ordersData);
      } catch (error) {
        console.error("Error al conectar con el oráculo:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Toggle logic for Completion
  const toggleAppointmentStatus = async (id: string) => {
    const appointment = appointments.find((a) => a.id === id);
    if (!appointment) return;

    const newStatus =
      appointment.status === "pending" ? "completed" : "pending";

    try {
      // 1. Avisar a la API/DB
      await fetch(`${API_URL}/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      // 2. Actualizar la interfaz localmente para que sea instantáneo
      setAppointments((prev) =>
        prev.map((a) =>
          a.id === id ? { ...a, status: newStatus as Status } : a,
        ),
      );
    } catch (error) {
      alert(
        "No se pudo actualizar la cita en las estrellas (error de conexión).",
      );
    }
  };

  const toggleOrderStatus = async (id: string) => {
    const order = orders.find((o) => o.id === id);
    if (!order) return;

    const newStatus = order.status === "pending" ? "completed" : "pending";
    try {
      // 1. Avisar a la API/DB
      await fetch(`${API_URL}/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      // 2. Actualizar la interfaz localmente para que sea instantáneo
      setOrders((prev) =>
        prev.map((o) =>
          o.id === id ? { ...o, status: newStatus as Status } : o,
        ),
      );
    } catch (error) {
      alert(
        "No se pudo actualizar la cita en las estrellas (error de conexión).",
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <div className="text-[#ffd700] animate-pulse font-bold">
          Consultando el oráculo...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] pb-20">
      {/* Mobile-First Header */}
      <header className="bg-[#1e1e1e] p-6 border-b border-purple-900/50 sticky top-0 z-10 shadow-xl">
        <h1 className="text-2xl font-bold text-[#ffd700] text-center uppercase tracking-tighter">
          Portal Místico
        </h1>
        <div className="flex justify-center mt-4 bg-[#2a2a2a] p-1 rounded-lg">
          <button
            onClick={() => setFilterStatus("pending")}
            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${filterStatus === "pending" ? "bg-purple-700 text-white" : "text-gray-400"}`}
          >
            Pendientes
          </button>
          <button
            onClick={() => setFilterStatus("completed")}
            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${filterStatus === "completed" ? "bg-green-700 text-white" : "text-gray-400"}`}
          >
            Finalizados
          </button>
        </div>
      </header>

      <main className="p-4 max-w-md mx-auto">
        {activeTab === "appointments" ? (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {appointments.filter((a) => a.status === filterStatus).length ===
            0 ? (
              <div className="text-center py-20 text-gray-500">
                No hay citas en esta lista.
              </div>
            ) : (
              appointments
                .filter((a) => a.status === filterStatus)
                .sort((a, b) => a.date.localeCompare(b.date))
                .map((appt) => (
                  <div
                    key={appt.id}
                    className="bg-[#1e1e1e] p-5 rounded-2xl mb-4 border border-purple-900/20 shadow-lg relative group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="bg-purple-900/40 text-purple-300 text-[10px] px-2 py-1 rounded uppercase font-bold tracking-widest">
                        {appt.serviceType}
                      </span>
                      <span className="text-gray-500 text-xs">{appt.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      {appt.clientName}
                    </h3>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-start gap-3">
                        <span className="text-purple-400 w-5">📱</span>
                        <p className="text-sm text-gray-300">
                          {appt.clientPhone}
                        </p>
                      </div>

                      {appt.notes && (
                        <div className="flex items-start gap-3 bg-purple-900/10 p-3 rounded-lg border border-purple-900/20">
                          <span className="text-purple-400 w-5 text-xs">
                            📝
                          </span>
                          <p className="text-sm text-gray-400 italic leading-tight">
                            {appt.notes}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleAppointmentStatus(appt.id)}
                        className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                          appt.status === "pending"
                            ? "bg-[#4a148c] text-white active:bg-purple-600"
                            : "bg-gray-700 text-gray-300"
                        }`}
                      >
                        {appt.status === "pending"
                          ? "Finalizar Cita"
                          : "Reabrir Cita"}
                      </button>
                    </div>
                  </div>
                ))
            )}
          </section>
        ) : (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {orders.filter((o) => o.status === filterStatus).length === 0 ? (
              <div className="text-center py-20 text-gray-500">
                No hay pedidos en esta lista.
              </div>
            ) : (
              orders
                .filter((o) => o.status === filterStatus)
                .map((order) => (
                  <div
                    key={order.id}
                    className="bg-[#1e1e1e] p-5 rounded-2xl mb-4 border border-yellow-900/20 shadow-lg border-l-4 border-l-[#ffd700] flex flex-col"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {order.clientName}
                        </h3>
                        <p className="text-sm text-gray-400">
                          📱 {order.clientPhone}
                        </p>
                      </div>
                      <span className="text-[#ffd700] text-xl font-mono font-bold">
                        ${order.totalPrice}
                      </span>
                    </div>

                    <div className="space-y-3 mb-5">
                      <div className="flex items-center gap-3">
                        <span className="text-yellow-600 w-5">📦</span>
                        <p className="text-sm text-gray-200 font-medium">
                          {order.productName}{" "}
                          <span className="text-yellow-600 text-xs">
                            x{order.quantity}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-start gap-3 text-gray-400">
                        <span className="text-yellow-600 w-5">📍</span>
                        <p className="text-xs leading-relaxed">
                          {order.clientAddress}
                        </p>
                      </div>

                      {order.notes && (
                        <div className="bg-yellow-900/10 p-3 rounded-lg text-xs text-gray-400 border border-yellow-900/20">
                          <span className="font-bold text-yellow-600 uppercase text-[10px] block mb-1">
                            Instrucciones:
                          </span>
                          {order.notes}
                        </div>
                      )}

                      <div className="flex items-center gap-3 text-gray-500">
                        <span className="text-yellow-600 w-5 text-xs">🚚</span>
                        <p className="text-[10px] uppercase font-bold tracking-tight">
                          Entrega estimada: {order.deliveryDate}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleOrderStatus(order.id)}
                      className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                        order.status === "pending"
                          ? "bg-yellow-600 text-black active:bg-yellow-500"
                          : "bg-gray-700 text-gray-300"
                      }`}
                    >
                      {order.status === "pending"
                        ? "Marcar como Entregado"
                        : "Revertir a Pendiente"}
                    </button>
                  </div>
                ))
            )}
          </section>
        )}
      </main>

      {/* Bottom Navigation Bar (Mobile Native Style) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#1e1e1e] border-t border-purple-900/30 px-6 py-3 flex justify-around shadow-[0_-10px_20px_rgba(0,0,0,0.5)]">
        <button
          onClick={() => setActiveTab("appointments")}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === "appointments" ? "text-[#ffd700]" : "text-gray-500"}`}
        >
          <span className="text-xl">📅</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">
            Citas
          </span>
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === "orders" ? "text-[#ffd700]" : "text-gray-500"}`}
        >
          <span className="text-xl">🔮</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">
            Pedidos
          </span>
        </button>
      </nav>
    </div>
  );
}

export default App;
