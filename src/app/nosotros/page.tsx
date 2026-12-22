import Image from "next/image";

// Iconos reservados para misión, visión y valores.
// import { FaBullseye, FaEye, FaHeart } from "react-icons/fa";

function Nosotros() {
  return (
    <section className="flex-1 w-full min-w-0 bg-[#f8fbff] px-4 py-6 sm:px-6 sm:py-8 md:px-8 lg:px-10">

      <div className="@container w-full min-w-0 max-w-[1500px] mx-auto">

        {/* ENCABEZADO */}
        <div className="text-center mb-6 sm:mb-8">

          <span className="text-[#03399e] font-semibold uppercase tracking-[2px] sm:tracking-[3px] text-[1.2rem] sm:text-[1.4rem]">
            Conócenos
          </span>

          <h1 className="text-[2.6rem] sm:text-[3.4rem] md:text-[4rem] lg:text-[5rem] font-bold leading-tight text-[#03399e] mt-2">
            Clínica Dental Dra. Ingrid Abreu
          </h1>

          <div className="w-20 h-1 bg-[#009bd3] mx-auto mt-3 rounded-full" />

          <p className="text-gray-600 mt-3 text-[1.4rem] sm:text-[1.6rem] lg:text-[1.8rem] leading-relaxed">
            Comprometidos con tu sonrisa, tu bienestar y tu salud bucodental.
          </p>

        </div>

        {/* CONTENEDOR PRINCIPAL */}
        <div className="grid grid-cols-1 @min-[850px]:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] gap-5 lg:gap-6 items-stretch">

          {/* LADO IZQUIERDO - QUIÉNES SOMOS */}
          <div className="w-full min-w-0 bg-white rounded-2xl shadow-md border border-blue-50 px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">

            <div className="flex flex-col items-center justify-center text-center h-full">

              {/* ICONO DEL DIENTE */}
              <div className="relative w-[8rem] h-[8rem] sm:w-[10rem] sm:h-[10rem] lg:w-28 lg:h-28 flex items-center justify-center mb-4 shrink-0">

                <Image
                  src="/Diente.jpg"
                  alt="Diente sonriente"
                  fill
                  sizes="112px"
                  className="object-contain"
                />

              </div>

              {/* TÍTULO */}
              <h2 className="text-[2.4rem] sm:text-[2.8rem] lg:text-[3.4rem] font-bold leading-tight text-[#03399e] mb-4 sm:mb-5">
                ¿Quiénes somos?
              </h2>

              {/* TEXTO */}
              <p className="w-full text-gray-700 text-[1.5rem] sm:text-[1.6rem] lg:text-[1.8rem] leading-[1.8] font-bold">
                La Clínica Dental Dra. Ingrid Abreu es un centro
                odontológico comprometido con el cuidado de la
                salud bucodental de nuestros pacientes.
                Nuestro propósito es ofrecer tratamientos
                odontológicos de calidad, brindando una atención
                profesional, personalizada y humana.
                Trabajamos para que cada paciente se sienta
                cómodo, seguro y confiado, ofreciendo soluciones
                que contribuyan a mejorar su salud y bienestar.
              </p>

            </div>

          </div>

          {/* LADO DERECHO - IMÁGENES */}
          <div className="grid grid-cols-1 @min-[550px]:grid-cols-2 gap-5 min-w-0 w-full items-center">

            {/* IMAGEN 1 */}
            <div className="relative w-full min-w-0 max-w-[500px] mx-auto aspect-[3/4] bg-white rounded-2xl shadow-md overflow-hidden">

              <Image
                src="/mision-vision-valores.png"
                alt="Clínica Dental - Misión, visión y valores"
                fill
                className="object-contain"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
              />

            </div>

            {/* IMAGEN 2 */}
            <div className="relative w-full min-w-0 max-w-[500px] mx-auto aspect-[3/4] bg-white rounded-2xl shadow-md overflow-hidden">

              <Image
                src="/deberes-y-derechos.png"
                alt="Clínica Dental - Deberes y derechos"
                fill
                className="object-contain"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
              />

            </div>

          </div>

        </div>

        {/* MISIÓN, VISIÓN Y VALORES - RESERVADO PARA DESPUÉS */}

        {/*
        <div className="grid grid-cols-1 @min-[550px]:grid-cols-2 @min-[850px]:grid-cols-3 gap-5 items-start mt-6">

          <div className="bg-white rounded-2xl shadow-md border border-gray-100 px-5 py-6 sm:px-6 text-center flex flex-col items-center hover:shadow-xl transition-all duration-300">

            <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-3">
              <FaBullseye className="text-[#03399e] text-2xl" />
            </div>

            <h3 className="text-[2.2rem] lg:text-[2.8rem] font-bold text-[#03399e] mb-4">
              Misión
            </h3>

            <p className="text-gray-500 text-[1.5rem] lg:text-[1.8rem] leading-[1.6]">
              Desarrollar e implementar un concepto de
              odontología capaz de prevenir y realizar
              todo tipo de tratamientos bucodentales,
              teniendo como objetivos principales
              fomentar en la sociedad la importancia
              y necesidad de cuidar la salud bucodental
              y solucionar los problemas bucodentales
              de nuestros pacientes.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-md border border-gray-100 px-5 py-6 sm:px-6 text-center flex flex-col items-center hover:shadow-xl transition-all duration-300">

            <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-3">
              <FaEye className="text-[#03399e] text-2xl" />
            </div>

            <h3 className="text-[2.2rem] lg:text-[2.8rem] font-bold text-[#03399e] mb-4">
              Visión
            </h3>

            <p className="text-gray-500 text-[1.5rem] lg:text-[1.8rem] leading-[1.6]">
              Clínica Dental Ingrid Abreu es una entidad
              que pretende ser un referente a seguir
              dentro del ramo de odontología,
              por la calidad de su trabajo
              y por el trato humano.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-md border border-gray-100 px-5 py-6 sm:px-6 text-center flex flex-col items-center hover:shadow-xl transition-all duration-300">

            <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-3">
              <FaHeart className="text-[#03399e] text-2xl" />
            </div>

            <h3 className="text-[2.2rem] lg:text-[2.8rem] font-bold text-[#03399e] mb-4">
              Valores
            </h3>

            <p className="text-gray-500 text-[1.5rem] lg:text-[1.8rem] leading-[1.6]">
              Los valores que la Clínica Dental Ingrid
              Abreu promueve entre sus pacientes y
              empleados se resumen en la búsqueda
              continua de resultados que favorezcan
              y satisfagan a todos los miembros de
              nuestra organización, siempre teniendo
              presente a nuestros pacientes.
            </p>

          </div>

        </div>
        */}

      </div>

    </section>
  );
}

export default Nosotros;