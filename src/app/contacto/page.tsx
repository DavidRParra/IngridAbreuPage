"use client";

import { useState } from "react";
import {
  FaRegCalendarAlt,
  FaRegUser,
  FaPhoneAlt,
  FaRegEnvelope,
  FaTooth,
  FaRegCommentDots,
  FaCalendarPlus,
} from "react-icons/fa";

export default function ContactoPage() {
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    fecha: "",
    servicio: "",
    mensaje: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const mensaje = `Hola, me gustaría solicitar una cita dental.

Nombre: ${form.nombre}
Teléfono: ${form.telefono}
Correo: ${form.correo || "No indicado"}
Fecha preferida: ${form.fecha}
Servicio: ${form.servicio}
Mensaje: ${form.mensaje || "Ninguno"}`;

    const numero = "NUMERO_WHATSAPP";

    window.open(
      `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

     const inputStyle =
        "w-full h-14 rounded-xl border border-gray-300 bg-white pl-12 pr-4 text-base md:text-lg text-gray-700 outline-none focus:border-[#009DCE] focus:ring-2 focus:ring-[#009DCE]/20 transition-all";

        const labelStyle =
        "block mb-3 text-base md:text-lg font-semibold text-[#17243D]";

        const iconStyle =
        "absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-500";

  return (
     <section className="flex w-full min-h-[calc(100vh-85px)] items-center justify-center px-6 py-12 md:px-10">
        <div className="w-full max-w-[850px] rounded-3xl border border-blue-100 bg-white p-8 shadow-lg md:p-12">

        {/* Título */}
        <div className="mb-8 flex items-center gap-4 text-[#03399E]">
        <FaRegCalendarAlt className="text-4xl" />

        <h1 className="text-3xl font-bold md:text-4xl">
            Formulario de Cita
        </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

         <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {/* Nombre */}
            <div>
              <label htmlFor="nombre" className={labelStyle}>
                Nombre completo *
              </label>

              <div className="relative">
                <FaRegUser className={iconStyle} />

                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  placeholder="Ingresa tu nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  className={inputStyle}
                  required
                />
              </div>
            </div>

            {/* Teléfono */}
            <div>
              <label htmlFor="telefono" className={labelStyle}>
                Teléfono *
              </label>

              <div className="relative">
                <FaPhoneAlt className={iconStyle} />

                <input
                  id="telefono"
                  type="tel"
                  name="telefono"
                  placeholder="(809) 000-0000"
                  value={form.telefono}
                  onChange={handleChange}
                  className={inputStyle}
                  required
                />
              </div>
            </div>

            {/* Correo */}
            <div>
              <label htmlFor="correo" className={labelStyle}>
                Correo electrónico
              </label>

              <div className="relative">
                <FaRegEnvelope className={iconStyle} />

                <input
                  id="correo"
                  type="email"
                  name="correo"
                  placeholder="ejemplo@correo.com"
                  value={form.correo}
                  onChange={handleChange}
                  className={inputStyle}
                />
              </div>
            </div>

            {/* Fecha */}
            <div>
              <label htmlFor="fecha" className={labelStyle}>
                Fecha preferida *
              </label>

              <div className="relative">
                <FaRegCalendarAlt className={iconStyle} />

                <input
                  id="fecha"
                  type="date"
                  name="fecha"
                  value={form.fecha}
                  onChange={handleChange}
                  min={new Date().toLocaleDateString("en-CA")}
                  className={inputStyle}
                  required
                />
              </div>
            </div>
          </div>

          {/* Servicio */}
          <div>
            <label htmlFor="servicio" className={labelStyle}>
              Servicio de interés *
            </label>

            <div className="relative">
              <FaTooth className={iconStyle} />

              <select
                id="servicio"
                name="servicio"
                value={form.servicio}
                onChange={handleChange}
                className={inputStyle}
                required
              >
                <option value="">Selecciona un servicio</option>
                <option>Evaluación odontológica</option>
                <option>Limpieza dental</option>
                <option>Ortodoncia</option>
                <option>Blanqueamiento dental</option>
                <option>Extracción dental</option>
                <option>Endodoncia</option>
                <option>Prótesis dental</option>
                <option>Odontopediatría</option>
                <option>Otro servicio</option>
              </select>
            </div>
          </div>

          {/* Mensaje */}
          <div>
            <label htmlFor="mensaje" className={labelStyle}>
              Mensaje (opcional)
            </label>

            <div className="relative">
              <FaRegCommentDots className="absolute left-3 top-4 text-gray-500" />

              <textarea
                id="mensaje"
                name="mensaje"
                placeholder="Cuéntanos brevemente el motivo de tu cita..."
                value={form.mensaje}
                onChange={handleChange}
                rows={4}
                className="w-full resize-none rounded-lg border border-gray-300 py-3 pl-10 pr-3 text-sm text-gray-700 outline-none transition-all focus:border-[#009DCE] focus:ring-2 focus:ring-[#009DCE]/20"
              />
            </div>
          </div>

          {/* Botón */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#03399E] py-3.5 font-semibold text-white transition-colors hover:bg-[#005BC4]"
          >
            <FaCalendarPlus className="text-xl" />
            Solicitar Cita
          </button>

        </form>
      </div>
    </section>
  );
}