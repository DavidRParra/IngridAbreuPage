"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Poppins, Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const imagenes = [
  "/Warm Family Portrait with Curved Waves.png",
  "/Modern Minimalist Banner with Smiling Woman.png",
];

export default function Home() {
  const [imagenActual, setImagenActual] = useState(0);

  // CAMBIO AUTOMÁTICO CADA 5 SEGUNDOS
  useEffect(() => {
    const intervalo = setInterval(() => {
      setImagenActual(
        (anterior) => (anterior + 1) % imagenes.length
      );
    }, 5000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="@container flex flex-1 w-full min-w-0 flex-col">

      {/* HERO PRINCIPAL */}
      <section
        className="
          relative isolate flex flex-1 w-full min-w-0 min-h-[580px] sm:min-h-[600px] md:min-h-[650px] lg:min-h-[650px] overflow-hidden bg-[#f7f8fc] "
      >

        {/* IMÁGENES DEL CARRUSEL */}
        {imagenes.map((imagen, index) => (
          <div
            key={imagen}
            aria-hidden={index !== imagenActual}
            className={` absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none
              ${
                index === imagenActual
                  ? "opacity-100"
                  : "opacity-0"
              }
            `}
          >

            <Image
              src={imagen}
              alt={
                index === 0
                  ? "Familia sonriendo"
                  : "Joven sonriendo"
              }
              fill
              priority={index === 0}
              sizes="100vw"
              className=" object-cover object-[70%_center] sm:object-[65%_center] @min-[850px]:object-center"
            />

          </div>
        ))}

        {/* DEGRADADO PARA CELULARES Y TABLETS */}
        <div
          aria-hidden="true"
          className=" absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-white/95 via-white/80 to-white/10 @min-[850px]:hidden "
        />

        {/* TEXTO PRINCIPAL */}
        <div
          className=" relative z-10 flex flex-1 w-full min-w-0 items-center px-6 py-12 pb-20 sm:px-10 sm:py-16 sm:pb-24 md:px-14 lg:px-20 xl:px-24  "
        >

          <div
            className={` w-full min-w-0 max-w-[650px] sm:max-w-[500px] @min-[850px]:w-[52%] @min-[850px]:max-w-[650px]
              ${poppins.className}
            `}
          >

            {/* TÍTULO */}
            <h1
              className={` ${montserrat.className} text-[#03399e] text-[3rem] sm:text-[3.6rem] md:text-[4rem]  @min-[850px]:text-[4.5rem] font-bold leading-[1.2]
                tracking-[-0.03em]
              `}
            >
              Di hola a una{" "}

              <span className="font-extrabold">
                atención dental avanzada
              </span>{" "}

              para la vida real.
            </h1>

            {/* DESCRIPCIÓN */}
            <p
              className=" mt-5 sm:mt-6 text-[#263456]  text-[1.5rem]  sm:text-[1.6rem]  md:text-[1.8rem]  leading-[1.8] font-normal "
            >
              En la Clínica Dental Dra. Ingrid Abreu,
              ofrecemos una atención integral que es
              simple, cómoda y para toda la familia,
              porque creemos que el cuidado dental
              no debería ser una tarea, sino algo
              que esperar con agrado.
            </p>

            {/* BOTÓN DE CITAS */}
            <Link
              href="/citas"
              className=" mt-6 sm:mt-8 inline-flex w-full sm:w-auto min-h-[4.6rem] items-center justify-center rounded-full bg-[#03399e] px-6 sm:px-8 py-4 text-white
                text-[1.4rem] sm:text-[1.5rem] md:text-[1.6rem] text-center font-semibold transition-all duration-300 hover:bg-[#00266e] lg:hover:scale-105 active:scale-95 "
            >
              Agenda Cita con nosotros
            </Link>

          </div>

        </div>

        {/* INDICADORES DEL CARRUSEL */}
        <div
          className=" absolute bottom-5 sm:bottom-6 left-1/2 z-20 flex items-center -translate-x-1/2  gap-2 sm:gap-3 "
        >

          {imagenes.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setImagenActual(index)}
              aria-label={`Mostrar imagen ${index + 1}`}
              aria-pressed={imagenActual === index}
              className="flex min-w-[28px] h-[32px] cursor-pointer items-center justify-center"
            >

              <span
                className={`
                  block h-3 rounded-full
                  transition-all duration-300
                  ${
                    imagenActual === index
                      ? "w-9 bg-[#03399e]"
                      : "w-3 bg-gray-400"
                  }
                `}
              />

            </button>
          ))}

        </div>

      </section>

    </div>
  );
}