import React, { useState } from 'react';
import { createOrder } from '../services/api';
import { X, CheckCircle2, CreditCard, Lock, ArrowRight } from 'lucide-react';

export default function PurchaseModal({ plan, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('MercadoPago / Tarjeta');
  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) {
      setErrorMsg('Por favor completa nombre y correo electrónico.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const res = await createOrder({
      studentName: name,
      studentEmail: email,
      studentPhone: phone,
      planId: plan.id,
      paymentMethod
    });

    setSubmitting(false);

    if (res.success) {
      setCompletedOrder(res);
    } else {
      setErrorMsg(res.error || 'Ocurrió un error al procesar la compra.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#161B26] border border-gray-700/90 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-gray-800 text-gray-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {completedOrder ? (
          <div className="text-center space-y-6 py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-white">¡Gracias por tu Compra!</h3>
              <p className="text-sm text-gray-300">
                Tu suscripción al <strong className="text-[#FFD100]">{plan.title}</strong> ha sido registrada con éxito.
              </p>
            </div>

            <div className="bg-[#0B0F17] p-4 rounded-2xl border border-gray-800 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">N° de Orden:</span>
                <span className="font-mono font-bold text-white">#{completedOrder.orderId || 'SEP-9821'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Alumno:</span>
                <span className="font-semibold text-white">{name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Monto Abonado:</span>
                <span className="font-bold text-[#FFD100]">${Number(plan.price).toLocaleString('es-AR')}</span>
              </div>
            </div>

            <p className="text-xs text-gray-400">
              El Prof. Santiago se pondrá en contacto a tu WhatsApp ({phone || email}) para enviarte tu evaluación inicial.
            </p>

            <button
              onClick={onClose}
              className="w-full py-3 bg-[#FFD100] text-black font-extrabold rounded-xl hover:bg-[#E6BC00] transition-all"
            >
              Cerrar y Volver a la Web
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="text-xs font-bold text-[#FFD100] uppercase tracking-wider">Finalizar Contratación</span>
              <h3 className="text-2xl font-extrabold text-white mt-1">{plan.title}</h3>
              <p className="text-xs text-gray-400 mt-1 font-mono">${Number(plan.price).toLocaleString('es-AR')} / mes</p>
            </div>

            {errorMsg && (
              <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl text-xs text-red-400 font-medium">
                {errorMsg}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Nombre Completo *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Lucas Gómez"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm focus:border-[#FFD100] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Correo Electrónico *</label>
                <input
                  type="email"
                  required
                  placeholder="tuemail@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm focus:border-[#FFD100] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Teléfono / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="+54 9 11 1234-5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm focus:border-[#FFD100] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Medio de Pago</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm focus:border-[#FFD100] focus:outline-none"
                >
                  <option value="MercadoPago / Tarjeta">MercadoPago / Tarjeta de Débito/Crédito</option>
                  <option value="Transferencia Bancaria">Transferencia Bancaria (10% OFF)</option>
                  <option value="Efectivo en Sala SEP">Efectivo en Sala SEP</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-[#FFD100] hover:bg-[#E6BC00] text-black font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FFD100]/20 disabled:opacity-50"
              >
                {submitting ? 'Procesando...' : 'Confirmar & Abonar Plan'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-gray-500 text-center flex items-center justify-center gap-1">
              <Lock className="w-3 h-3" /> Transacción simulación segura - SEP Gym
            </p>

          </form>
        )}

      </div>
    </div>
  );
}
