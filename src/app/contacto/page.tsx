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

  // ESTILOS DE LOS CAMPOS
  const inputStyle =
    "block w-full min-w-0 max-w-full h-[4.6rem] md:h-[4.2rem] rounded-xl border border-gray-300 bg-white pl-[4rem] pr-4 text-[16px] md:text-[1.5rem] text-gray-700 outline-none focus:border-[#009DCE] focus:ring-2 focus:ring-[#009DCE]/20 transition-all";

  // ESTILOS DE LAS ETIQUETAS
  const labelStyle =
    "block mb-2 md:mb-3 text-[1.4rem] md:text-[1.5rem] font-semibold text-[#17243D]";

  // ESTILOS DE LOS ICONOS
  const iconStyle =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[1.6rem] text-gray-500 pointer-events-none";

  return (
    <section className="flex flex-1 w-full min-w-0 items-center justify-center px-4 py-6 sm:px-6 sm:py-8 md:px-10 lg:py-12">

      {/* CONTENEDOR PRINCIPAL */}
      <div className="@container w-full min-w-0 max-w-[850px] rounded-2xl sm:rounded-3xl border border-blue-100 bg-white p-4 sm:p-8 md:p-10 lg:p-12 shadow-lg">

        {/* TÍTULO */}
        <div className="mb-6 md:mb-8 flex items-center gap-3 sm:gap-4 text-[#03399E]">

          <FaRegCalendarAlt className="shrink-0 text-[2.6rem] sm:text-4xl" />

          <h1 className="text-[2.2rem] sm:text-3xl md:text-4xl font-bold leading-tight">
            Formulario de Cita
          </h1>

        </div>

        {/* FORMULARIO */}
        <form
          onSubmit={handleSubmit}
          className="w-full min-w-0 space-y-5 md:space-y-6"
        >

          {/* DISTRIBUCIÓN RESPONSIVE */}
          <div className="grid grid-cols-1 @min-[500px]:grid-cols-2 gap-5 md:gap-6">

            {/* NOMBRE */}
            <div className="min-w-0">

              <label htmlFor="nombre" className={labelStyle}>
                Nombre completo *
              </label>

              <div className="relative min-w-0">

                <FaRegUser className={iconStyle} />

                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  placeholder="Ingresa tu nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  autoComplete="name"
                  className={inputStyle}
                  required
                />

              </div>

            </div>

            {/* TELÉFONO */}
            <div className="min-w-0">

              <label htmlFor="telefono" className={labelStyle}>
                Teléfono *
              </label>

              <div className="relative min-w-0">

                <FaPhoneAlt className={iconStyle} />

                <input
                  id="telefono"
                  type="tel"
                  name="telefono"
                  placeholder="(809) 000-0000"
                  value={form.telefono}
                  onChange={handleChange}
                  autoComplete="tel"
                  className={inputStyle}
                  required
                />

              </div>

            </div>

            {/* CORREO */}
            <div className="min-w-0">

              <label htmlFor="correo" className={labelStyle}>
                Correo electrónico
              </label>

              <div className="relative min-w-0">

                <FaRegEnvelope className={iconStyle} />

                <input
                  id="correo"
                  type="email"
                  name="correo"
                  placeholder="ejemplo@correo.com"
                  value={form.correo}
                  onChange={handleChange}
                  autoComplete="email"
                  className={inputStyle}
                />

              </div>

            </div>

            {/* FECHA */}
            <div className="min-w-0">

              <label htmlFor="fecha" className={labelStyle}>
                Fecha preferida *
              </label>

              <div className="relative min-w-0">

                <FaRegCalendarAlt className={iconStyle} />

                <input
                  id="fecha"
                  type="date"
                  name="fecha"
                  value={form.fecha}
                  onChange={handleChange}
                  min={new Date().toLocaleDateString("en-CA")}
                  className={`${inputStyle} appearance-none`}
                  required
                />

              </div>

            </div>

          </div>

          {/* SERVICIO */}
          <div className="w-full min-w-0">

            <label htmlFor="servicio" className={labelStyle}>
              Servicio de interés *
            </label>

            <div className="relative min-w-0">

              <FaTooth className={iconStyle} />

              <select
                id="servicio"
                name="servicio"
                value={form.servicio}
                onChange={handleChange}
                className={`${inputStyle} cursor-pointer`}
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

          {/* MENSAJE */}
          <div className="w-full min-w-0">

            <label htmlFor="mensaje" className={labelStyle}>
              Mensaje (opcional)
            </label>

            <div className="relative min-w-0">

              <FaRegCommentDots className="absolute left-4 top-4 text-[1.6rem] text-gray-500 pointer-events-none" />

              <textarea
                id="mensaje"
                name="mensaje"
                placeholder="Cuéntanos brevemente el motivo de tu cita..."
                value={form.mensaje}
                onChange={handleChange}
                rows={4}
                className="block w-full min-w-0 max-w-full min-h-[10rem] resize-y rounded-lg border border-gray-300 bg-white py-3 pl-[4rem] pr-4 text-[16px] md:text-[1.5rem] text-gray-700 outline-none transition-all focus:border-[#009DCE] focus:ring-2 focus:ring-[#009DCE]/20"
              />

            </div>

          </div>

          {/* BOTÓN */}
          <button
            type="submit"
            className="flex w-full min-h-[4.6rem] cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#03399E] px-4 py-3.5 text-[1.5rem] md:text-[1.6rem] font-semibold text-white transition-all duration-300 hover:bg-[#005BC4]"
          >

            <FaCalendarPlus className="shrink-0 text-xl" />

            Solicitar Cita

          </button>

        </form>

      </div>

    </section>
  );
}