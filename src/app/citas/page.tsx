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

  // ESTADOS PARA GUARDAR EL FORMULARIO
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

  // MODIFICADO: GUARDAR EN LA BASE DE DATOS Y ABRIR WHATSAPP
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
  // GUARDAR EN LA BASE DE DATOS
  const response = await fetch("/apis/citas", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form),
  });

  // NUEVO: VERIFICAR RESPUESTA DE LA API
  const contentType = response.headers.get("content-type");

  if (!contentType?.includes("application/json")) {
    console.error("Estado HTTP:", response.status);
    console.error("URL de respuesta:", response.url);
    console.error("Redirección:", response.redirected);

    throw new Error(
      `Error HTTP ${response.status}: La API no devuelve JSON.`
    );
  }

  const data = await response.json();

  // VALIDAR RESPUESTA DE LA API
  if (!response.ok || !data.success) {
    throw new Error(
      data.message || "No se pudo guardar la cita."
    );
  }

  setSuccess("Cita guardada correctamente.");
      // GENERAR MENSAJE DE WHATSAPP
      const mensaje = `Hola, me gustaría solicitar una cita dental.

      Nombre: ${form.nombre}
      Teléfono: ${form.telefono}
      Correo: ${form.correo || "No indicado"}
      Fecha preferida: ${form.fecha}
      Servicio: ${form.servicio}
      Mensaje: ${form.mensaje || "Ninguno"}`;

      // NÚMERO DE WHATSAPP DE LA CLÍNICA
      const numero = "NUMERO_WHATSAPP";

      // LIMPIAR FORMULARIO
      setForm({
        nombre: "",
        telefono: "",
        correo: "",
        fecha: "",
        servicio: "",
        mensaje: "",
      });

      // ABRIR WHATSAPP DESPUÉS DE GUARDAR
      window.location.href =
        `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Ocurrió un error al guardar la cita."
      );
    } finally {
      setLoading(false);
    }
  };

  // ESTILOS DE LOS CAMPOS
  const inputStyle =
    "block w-full min-w-0 max-w-full h-[4.6rem] md:h-[4.2rem] rounded-lg border border-[#A8BFCE] bg-white px-4 text-[16px] md:text-[1.5rem] text-gray-700 placeholder:text-gray-400 outline-none transition-all focus:border-[#03399E] focus:ring-2 focus:ring-[#03399E]/10";

  // ESTILOS DE LAS ETIQUETAS
  const labelStyle =
    "block mb-2 text-[1.4rem] md:text-[1.5rem] font-medium text-[#17243D]";

  // ESTILOS DE LOS ICONOS
  const iconStyle =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#03399E] text-[1.6rem] pointer-events-none";

  return (
    <section className="@container flex flex-1 w-full min-w-0 items-center justify-center px-4 py-6 sm:px-6 sm:py-8 lg:px-12 lg:py-10">

      {/* CONTENEDOR PRINCIPAL */}
      <div className="w-full min-w-0 max-w-[1200px] rounded-2xl sm:rounded-3xl border-2 border-[#03399E] bg-white p-4 sm:p-6 md:p-8 lg:p-10 shadow-lg">
        {/* ENCABEZADO */}
        <div className="mb-5 sm:mb-7 flex items-center gap-3 sm:gap-5">

          {/* ICONO DEL CALENDARIO */}
          <div className="flex w-[4.5rem] h-[4.5rem] sm:w-16 sm:h-16 md:w-20 md:h-20 shrink-0 items-center justify-center rounded-xl bg-[#EAF1FF]">

            <FaCalendarPlus className="text-[2.2rem] sm:text-3xl md:text-4xl text-[#03399E]" />

          </div>

          {/* TÍTULO Y DESCRIPCIÓN */}
          <div className="min-w-0">

            <h1 className="mb-1 text-[2.2rem] sm:text-[2.8rem] md:text-[3.5rem] lg:text-5xl font-bold leading-tight text-[#03399E]">
              Formulario de Cita
            </h1>

            <p className="text-[1.3rem] sm:text-[1.5rem] md:text-xl text-gray-600 leading-relaxed">
              Agenda tu próxima visita con nosotros.
            </p>

          </div>

        </div>

        {/* LÍNEA DIVISORIA */}
        <div className="mb-5 sm:mb-7 border-t border-gray-200" />

        {/* FORMULARIO */}
        <form
          onSubmit={handleSubmit}
          className="w-full min-w-0 space-y-5 md:space-y-6"
        >

          {/* DISTRIBUCIÓN RESPONSIVE */}
          <div className="grid grid-cols-1 @min-[600px]:grid-cols-2 gap-x-6 lg:gap-x-8 gap-y-5 md:gap-y-6">

            {/* NOMBRE */}
            <div className="min-w-0">

              <label htmlFor="nombre" className={labelStyle}>
                Nombre completo{" "}
                <span className="text-red-500">*</span>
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
                  className={`${inputStyle} pl-[4rem]`}
                  maxLength={255}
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
                  className={`${inputStyle} pl-[4rem]`}
                  required
                />

              </div>
            </div>

            {/* CORREO ELECTRÓNICO */}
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
                  className={`${inputStyle} pl-[4rem]`}
                  maxLength={255}
                />

              </div>
            </div>

            {/* FECHA PREFERIDA */}
            <div className="min-w-0">

              <label htmlFor="fecha" className={labelStyle}>
                Fecha preferida{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative min-w-0">

                <FaRegCalendarAlt className={iconStyle} />

                <input
                  id="fecha"
                  type="date"
                  name="fecha"
                  value={form.fecha}
                  onChange={handleChange}
                  min={new Intl.DateTimeFormat("sv-SE", {
                    timeZone: "America/Santo_Domingo",
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                  }).format(new Date())}
                  className={`${inputStyle} pl-[4rem] appearance-none`}
                  required
                />

              </div>
            </div>

            {/* SERVICIO DE INTERÉS */}
            <div className="min-w-0 @min-[600px]:col-span-2">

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
          <div className="w-full min-w-0">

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
              maxLength={255}
              className="block w-full min-w-0 max-w-full min-h-[9rem] resize-y rounded-lg border border-[#A8BFCE] bg-white px-4 py-3 md:px-5 md:py-4 text-[16px] md:text-[1.5rem] text-gray-700 placeholder:text-gray-400 outline-none transition-all focus:border-[#03399E] focus:ring-2 focus:ring-[#03399E]/10"
            />

          </div>

          {/* NUEVO: MENSAJE DE ERROR */}
          {error && (
            <div
              role="alert"
              className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[1.4rem] font-medium text-red-600"
            >
              {error}
            </div>
          )}

          {/* NUEVO: MENSAJE EXITOSO */}
          {success && (
            <div
              role="status"
              className="w-full rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[1.4rem] font-medium text-green-700"
            >
              {success}
            </div>
          )}

          {/* BOTÓN Y MENSAJE DE WHATSAPP */}
          <div className="flex flex-col items-center justify-center gap-4 sm:gap-5 pt-2">

            {/* MODIFICADO: BOTÓN CON ESTADO DE CARGA */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full sm:w-auto min-h-[4.6rem] cursor-pointer items-center justify-center gap-4 sm:gap-5 rounded-full bg-[#03399E] px-6 sm:px-10 md:px-12 py-3 md:py-4 text-[1.5rem] md:text-xl font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#005BC4] hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Guardando cita..." : "Confirmar cita"}

              <FaArrowRight className="shrink-0 text-xl" />

            </button>

            {/* INFORMACIÓN DE WHATSAPP */}
            <div className="flex items-center justify-center gap-2 text-center">

              <FaWhatsapp className="shrink-0 text-[1.8rem] text-[#25D366]" />

              <p className="text-[1.2rem] sm:text-[1.4rem] md:text-lg text-gray-500 leading-relaxed">
                Continúa tu solicitud por WhatsApp.
              </p>

            </div>

          </div>

        </form>

      </div>

    </section>
  );
}