"use client";

import Link from "next/link";
import Image from "next/image";
import { Great_Vibes } from "next/font/google";
import {
  FaChevronDown,
  FaPhone,
  FaArrowRight,
  FaMapMarked,
  FaHome,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

type NavBarProps = {
  menuAbierto: boolean;
  setMenuAbierto: (abierto: boolean) => void;
};

// SERVICIOS
const servicios = [
  "Diagnóstico y preventivo",
  "Ortodoncia",
  "Periodoncia",
  "Odontología prostética",
  "Procedimientos estéticos",
  "Odontología restauradora",
  "Cirugía oral",
  "Endodoncia",
  "Atención de emergencia",
  "Odontología pediátrica",
  "Apnea del sueño",
  "Sedación",
];

// ACCESIBILIDAD
const accesibilidad = [
  "Plan dental con descuento",
  "Planes de seguro dental",
  "Opciones de financiamiento",
];

function NavBar({ menuAbierto, setMenuAbierto }: NavBarProps) {
  const estiloSubmenu =
    "block w-full rounded-md px-3 py-2 text-white hover:bg-white/15 transition-colors duration-200";

  // CERRAR MENÚ EN DISPOSITIVOS PEQUEÑOS
  const cerrarMenuMovil = () => {
    if (window.innerWidth < 1024) {
      setMenuAbierto(false);
    }
  };

  return (
    <div className="contents">

      {/* BARRA HORIZONTAL SUPERIOR */}
      <nav className="relative col-span-full w-full min-w-0 flex flex-wrap sm:flex-nowrap justify-between items-center gap-3 md:gap-4 px-3 py-3 sm:p-4 bg-white shadow-md z-30">

        {/* LOGO Y NOMBRE */}
       <div className="relative group flex items-center gap-2 sm:gap-3 min-w-0">

          {/* LOGO DEL DIENTE */}
          <div className="shrink-0">

            <Link href="/doctora">
              <Image
                src="/dientelogo.png"
                alt="Logo de la clínica"
                width={150}
                height={50}
                className="object-contain w-[4rem] sm:w-[5rem] lg:w-[6rem] cursor-pointer"
              />
            </Link>

            {/* INFORMACIÓN FLOTANTE DE LA DOCTORA */}
            <Link
              href="/doctora"
              className="hidden lg:block absolute top-full left-0 mt-4 w-[28rem] max-w-[85vw] bg-white/90 backdrop-blur-md rounded-xl shadow-xl p-6 z-50 opacity-0 invisible -translate-y-3 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-300 before:absolute before:inset-x-0 before:-top-4 before:h-4"
            >
              <div className="flex flex-col items-center text-center gap-3">

                <Image
                  src="/Smiling Dental Professional Portrait.png"
                  alt="Dra. Ingrid Abreu"
                  width={150}
                  height={150}
                  className="w-[12rem] h-[12rem] object-cover rounded-full"
                />

                <h3 className="text-[#03399e] text-[1.8rem] font-bold">
                  Dra. Ingrid Abreu
                </h3>

                <p className="text-gray-600 text-[1.3rem] font-normal leading-relaxed">
                  Comprometida con la salud bucal y el bienestar
                  de sus pacientes, ofreciendo una atención
                  odontológica personalizada, profesional y
                  de calidad.
                </p>

              </div>
            </Link>

          </div>

          {/* NOMBRE DE LA CLÍNICA */}
          <Link
            href="/"
            className="flex flex-col items-center justify-center gap-[3px] min-w-0"
          >
            <span className="text-[0.9rem] sm:text-[1rem] md:text-[1.2rem] font-semibold tracking-[0.15em] md:tracking-[0.30em] text-black leading-none whitespace-nowrap">
              CLÍNICA DENTAL
            </span>

            <span
              className={`${greatVibes.className} text-[2rem] sm:text-[2.6rem] lg:text-[3.2rem] font-normal text-[#03399e] whitespace-nowrap leading-none`}
            >
              Dra. Ingrid Abreu
            </span>
          </Link>

        </div>

        {/* TELÉFONO, CITAS Y MENÚ MÓVIL */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-5 shrink-0 ml-auto">

          {/* TELÉFONO */}
          <div className="relative group">

            <a
              href="tel:+18297477125"
              aria-label="Llamar al +1 (829) 747-7125"
              className="flex items-center justify-center w-[3.6rem] h-[3.6rem] md:w-[4rem] md:h-[4rem] border border-[#03399e] text-[#03399e] rounded-full hover:bg-[#03399e] hover:text-white transition-all duration-300"
            >
              <FaPhone className="rotate-90 text-[1.4rem] md:text-[1.7rem]" />
            </a>

            {/* NÚMERO FLOTANTE */}
            <div className="hidden lg:block absolute top-full right-0 mt-3 bg-[#03399e] text-white px-5 py-3 rounded-lg shadow-lg whitespace-nowrap text-[1.5rem] font-semibold opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-300 z-50 pointer-events-none">

              +1 (829) 747-7125

              <div className="absolute -top-2 right-4 w-4 h-4 bg-[#03399e] rotate-45" />

            </div>

          </div>

          {/* BOTÓN CITAS */}
          <Link
            href="/citas"
            className="flex items-center justify-center gap-2 border border-transparent bg-[#03399e] text-white px-3 sm:px-4 py-2 rounded-full hover:bg-white hover:text-[#03399e] hover:border-[#03399e] text-[1.3rem] md:text-[1.8rem] font-bold whitespace-nowrap transition-all duration-300 min-h-[3.6rem]"
          >
            <FaArrowRight className="hidden sm:inline-block border rounded-full" />
            Citas
          </Link>

          {/* BOTÓN MENÚ PARA CELULARES Y TABLETS */}
          <button
            type="button"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuAbierto}
            aria-controls="menu-lateral"
            className="lg:hidden flex items-center justify-center w-[3.6rem] h-[3.6rem] bg-white text-[#03399e] text-[1.9rem] rounded-lg border border-[#03399e]/20 shadow-sm hover:bg-blue-50 transition-all duration-300 cursor-pointer"
          >
            {menuAbierto ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* BOTÓN MENÚ PARA COMPUTADORAS */}
        <button
          type="button"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
          aria-controls="menu-lateral"
          className="hidden lg:flex absolute top-[calc(100%+16px)] left-5 z-30 items-center justify-center w-[4rem] h-[4rem] bg-white text-[#03399e] text-[2rem] rounded-xl shadow-lg border border-gray-100 hover:bg-blue-50 hover:shadow-xl transition-all duration-300 cursor-pointer"
        >
          {menuAbierto ? <FaTimes /> : <FaBars />}
        </button>

      </nav>

      {/* FONDO OSCURO PARA EL MENÚ MÓVIL */}
      {menuAbierto && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 lg:hidden"
          onClick={() => setMenuAbierto(false)}
          aria-hidden="true"
        />
      )}

      {/* BARRA LATERAL AZUL */}
      {menuAbierto && (
        <nav
          id="menu-lateral"
          aria-label="Menú lateral"
          className="
            fixed inset-y-0 left-0 z-50
            w-[28rem] max-w-[85vw] h-dvh
            overflow-y-auto overscroll-contain
            bg-[#03399e] text-white
            border-r border-[#002b7a]
            shadow-xl
            lg:relative lg:inset-auto lg:z-auto
            lg:w-full lg:max-w-none lg:min-w-0
            lg:h-auto lg:shadow-none
            animate-[desplegarMenu_0.2s_ease-in-out]
          "
        >

          {/* ENCABEZADO DEL MENÚ MÓVIL */}
          <div className="lg:hidden flex items-center justify-between px-5 py-5 border-b border-white/25">

            <h2 className="text-[1.8rem] font-bold">
              Menú
            </h2>

            <button
              type="button"
              onClick={() => setMenuAbierto(false)}
              aria-label="Cerrar menú"
              className="flex items-center justify-center w-[3.8rem] h-[3.8rem] rounded-lg bg-white/10 hover:bg-white/20 text-white text-[2rem] cursor-pointer"
            >
              <FaTimes />
            </button>

          </div>

          <ul className="flex flex-col gap-4 lg:gap-5 px-5 pb-5 pt-5 lg:pt-[7.5rem] text-[1.5rem]">

            {/* INICIO */}
            <li>
              <Link
                href="/"
                onClick={cerrarMenuMovil}
                className="flex items-center gap-3 text-white hover:text-blue-200 font-bold py-2 transition-colors duration-200"
              >
                <FaHome className="text-white" />
                Inicio
              </Link>
            </li>

            {/* SERVICIOS */}
            <li>
              <details className="group">

                <summary className="flex gap-2 items-center text-white hover:text-blue-200 font-bold cursor-pointer py-2 list-none transition-colors">

                  Servicios

                  <FaChevronDown className="h-[1.3rem] w-[1.3rem] transition-transform duration-200 group-open:rotate-180" />

                </summary>

                <ul className="bg-[#002b7a] text-white mt-2 ml-2 p-2 border-l-2 border-white/40 rounded-lg flex flex-col gap-1">

                  {servicios.map((servicio) => (
                    <li key={servicio}>
                      <Link
                        href="#"
                        className={estiloSubmenu}
                      >
                        {servicio}
                      </Link>
                    </li>
                  ))}

                </ul>

              </details>
            </li>

            {/* SEPARADOR */}
            <li className="border-t border-white/25" />

            {/* ACCESIBILIDAD */}
            <li>
              <details className="group">

                <summary className="flex gap-2 items-center text-white hover:text-blue-200 font-bold cursor-pointer py-2 list-none transition-colors">

                  Accesibilidad

                  <FaChevronDown className="h-[1.3rem] w-[1.3rem] transition-transform duration-200 group-open:rotate-180" />

                </summary>

                <ul className="bg-[#002b7a] text-white mt-2 ml-2 p-2 border-l-2 border-white/40 rounded-lg flex flex-col gap-1">

                  {accesibilidad.map((opcion) => (
                    <li key={opcion}>
                      <Link
                        href="#"
                        className={estiloSubmenu}
                      >
                        {opcion}
                      </Link>
                    </li>
                  ))}

                </ul>

              </details>
            </li>

            {/* SEPARADOR */}
            <li className="border-t border-white/25" />

            {/* NOSOTROS */}
            <li>
              <Link
                href="/nosotros"
                onClick={cerrarMenuMovil}
                className="text-white hover:text-blue-200 font-bold block py-2 transition-colors duration-200"
              >
                Nosotros
              </Link>
            </li>

            {/* SEPARADOR */}
            <li className="border-t border-white/25" />

            {/* NUESTRA DOCTORA */}
            <li>
              <Link
                href="/doctora"
                onClick={cerrarMenuMovil}
                className="flex items-center gap-3 py-2 font-bold text-white hover:text-blue-200 transition-colors duration-200"
              >
                Nuestra Doctora
              </Link>
            </li>

            {/* SEPARADOR */}
            <li className="border-t border-white/25" />

              {/* CITAS */}
              <li>
                <Link
                  href="/citas"
                  onClick={cerrarMenuMovil}
                  className="flex items-center gap-3 py-2 font-bold text-white hover:text-blue-200 transition-colors duration-200"
                >
                  Citas
                </Link>
              </li>

              {/* SEPARADOR */}
              <li className="border-t border-white/25" />
          
            {/* UBICACIÓN */}
            <li className="flex flex-col items-start gap-3">

              <Link
                href="https://maps.app.goo.gl/w4Lz4Gwj9zCcWPBd9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-[.8rem] border border-white bg-white text-[#03399e] px-4 py-2 rounded-full hover:bg-blue-100 transition-all duration-300 text-[1.6rem] font-bold"
              >
                <FaMapMarked />
                La Vega
              </Link>

              <p className="text-white text-[1.2rem] font-bold leading-relaxed">
                La Vega, Avenida Pedro A. Rivera en la plaza
                azura, primer nivel.
              </p>

            </li>

          </ul>

        </nav>
      )}

    </div>
  );
}

export default NavBar;