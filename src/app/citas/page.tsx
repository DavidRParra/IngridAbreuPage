
"use client";

import { useState } from "react";
import {
  FaArrowRight,
  FaRegUser,
  FaPhoneAlt,
  FaRegEnvelope,
  FaRegCalendarAlt,
  FaCalendarPlus,
  FaWhatsapp,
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
    "w-full h-16 min-w-0 rounded-lg border border-[#A8BFCE] bg-white px-5 text-base md:text-lg text-gray-700 placeholder:text-gray-400 outline-none transition-all focus:border-[#03399E] focus:ring-2 focus:ring-[#03399E]/10";

  // ESTILOS DE LAS ETIQUETAS
  const labelStyle =
    "block mb-2 text-base md:text-lg font-medium text-[#17243D]";

  // ESTILOS DE LOS ICONOS
  const iconStyle =
    "absolute left-5 top-1/2 -translate-y-1/2 text-[#03399E] text-lg pointer-events-none";

  return (
    <section className="flex flex-1 w-full min-h-[calc(100dvh-180px)] items-center justify-center px-6 py-10 md:px-12">

      {/* CONTENEDOR PRINCIPAL */}
      <div className="w-full max-w-[1200px] rounded-3xl border border-blue-100 bg-white p-6 shadow-lg md:p-10">

        {/* ENCABEZADO */}
        <div className="mb-7 flex items-center gap-5">

          {/* ICONO DEL CALENDARIO */}
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#EAF1FF] md:h-20 md:w-20">
            <FaCalendarPlus className="text-3xl text-[#03399E] md:text-4xl" />
          </div>

          {/* TÍTULO Y DESCRIPCIÓN */}
          <div>
            <h1 className="mb-1 text-3xl font-bold text-[#03399E] md:text-5xl">
              Formulario de Cita
            </h1>

            <p className="text-base text-gray-600 md:text-xl">
              Agenda tu próxima visita con nosotros.
            </p>
          </div>

        </div>

        {/* LÍNEA DIVISORIA */}
        <div className="mb-7 border-t border-gray-200" />

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* DISTRIBUCIÓN EN DOS COLUMNAS */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">

            {/* NOMBRE */}
            <div className="min-w-0">
              <label htmlFor="nombre" className={labelStyle}>
                Nombre completo{" "}
                <span className="text-red-500">*</span>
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
                  className={`${inputStyle} pl-14`}
                  required
                />
              </div>
            </div>

            {/* TELÉFONO */}
            <div className="min-w-0">
              <label htmlFor="telefono" className={labelStyle}>
                Teléfono{" "}
                <span className="text-red-500">*</span>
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
                  className={`${inputStyle} pl-14`}
                  required
                />
              </div>
            </div>

            {/* CORREO ELECTRÓNICO */}
            <div className="min-w-0">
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
                  className={`${inputStyle} pl-14`}
                />
              </div>
            </div>

            {/* FECHA PREFERIDA */}
            <div className="min-w-0">
              <label htmlFor="fecha" className={labelStyle}>
                Fecha preferida{" "}
                <span className="text-red-500">*</span>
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
                  className={`${inputStyle} pl-14`}
                  required
                />
              </div>
            </div>

            {/* SERVICIO DE INTERÉS */}
            <div className="min-w-0 md:col-span-2">
              <label htmlFor="servicio" className={labelStyle}>
                Servicio de interés{" "}
                <span className="text-red-500">*</span>
              </label>

              <select
                id="servicio"
                name="servicio"
                value={form.servicio}
                onChange={handleChange}
                className={`${inputStyle} cursor-pointer`}
                required
              >
                <option value="">
                  Seleccione un servicio
                </option>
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
          <div>
            <label htmlFor="mensaje" className={labelStyle}>
              Mensaje (opcional)
            </label>

            <textarea
              id="mensaje"
              name="mensaje"
              placeholder="Cuéntanos el motivo de tu cita..."
              value={form.mensaje}
              onChange={handleChange}
              rows={4}
              className="w-full resize-none rounded-lg border border-[#A8BFCE] bg-white px-5 py-4 text-base text-gray-700 placeholder:text-gray-400 outline-none transition-all focus:border-[#03399E] focus:ring-2 focus:ring-[#03399E]/10 md:text-lg"
            />
          </div>

          {/* BOTÓN Y MENSAJE DE WHATSAPP */}
          <div className="flex flex-col items-center justify-center gap-5 pt-2">

            <button
              type="submit"
              className="flex cursor-pointer items-center justify-center gap-5 rounded-full bg-[#03399E] px-10 py-4 text-lg font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#005BC4] hover:shadow-md md:px-12 md:text-xl"
            >
              Confirmar cita
              <FaArrowRight className="text-xl" />
            </button>

            {/* INFORMACIÓN DE WHATSAPP */}
            <div className="flex items-center justify-center gap-2 text-center">

              <FaWhatsapp className="shrink-0 text-xl text-[#25D366]" />

              <p className="text-sm text-gray-500 md:text-lg">
                Continúa tu solicitud por WhatsApp.
              </p>

            </div>

          </div>

        </form>
      </div>
    </section>
  );
}
