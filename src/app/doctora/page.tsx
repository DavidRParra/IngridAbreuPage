import Image from "next/image";
import {
  FaGraduationCap,
  FaAward,
  FaBriefcaseMedical,
  FaStethoscope,
} from "react-icons/fa";

export default function DoctoraPage() {
  const informacion = [
    {
      titulo: "Formación académica",
      icono: FaGraduationCap,
      descripcion:
        "Información sobre sus estudios universitarios y formación en odontología.",
    },
    {
      titulo: "Certificaciones",
      icono: FaAward,
      descripcion:
        "Certificaciones, cursos y programas de actualización profesional.",
    },
    {
      titulo: "Experiencia profesional",
      icono: FaBriefcaseMedical,
      descripcion:
        "Trayectoria profesional y experiencia en la atención odontológica.",
    },
    {
      titulo: "Especialidades",
      icono: FaStethoscope,
      descripcion:
        "Áreas de especialización y tratamientos odontológicos.",
    },
  ];

  return (
    <section className="flex flex-1 w-full min-w-0 items-center justify-center bg-[#F4F8FA] px-4 py-3 sm:px-6 sm:py-4 lg:px-8">

      {/* CONTENEDOR PRINCIPAL - MÁS ANCHO */}
      <div className="@container w-full min-w-0 max-w-[1400px] rounded-2xl border border-blue-100 bg-white p-4 sm:p-5 md:p-6 shadow-md">

        {/* PERFIL DE LA DOCTORA */}
        <div className="grid grid-cols-1 @min-[650px]:grid-cols-[28%_minmax(0,1fr)] items-center gap-4 sm:gap-6 lg:gap-8">

          {/* FOTOGRAFÍA */}
          <div className="relative mx-auto w-full max-w-[300px] h-[260px] sm:h-[300px] @min-[650px]:h-[340px] overflow-hidden rounded-2xl bg-blue-50">

            <Image
              src="/Smiling Dental Professional Portrait.png"
              alt="Dra. Ingrid Abreu"
              fill
              sizes="(max-width: 480px) 85vw, 300px"
              className="object-cover object-top"
            />

          </div>

          {/* INFORMACIÓN DE LA DOCTORA */}
          {/* MÁS HORIZONTAL Y MENOS VERTICAL */}
          <div className="
            flex flex-col min-w-0 w-full justify-center
            text-center @min-[650px]:text-left
            bg-gradient-to-r
            from-[#A8D8F5]
            via-[#DCEFFA]
            to-white
            rounded-2xl
            px-5 sm:px-6 lg:px-8
            py-3 sm:py-4 lg:py-5
          ">

            <span className="mb-2 text-[1.2rem] sm:text-[1.4rem] font-semibold uppercase tracking-[2px] sm:tracking-[3px] text-[#009DCE]">
              Perfil profesional
            </span>

            <h1 className="mb-2 text-[2.8rem] sm:text-[3.4rem] lg:text-[4rem] font-bold leading-tight text-[#03399E]">
              Dra. Ingrid Abreu
            </h1>

            <h2 className="mb-3 text-[1.6rem] sm:text-[1.8rem] lg:text-[2rem] font-medium text-gray-500">
              Profesional de la odontología
            </h2>

            {/* LÍNEA DECORATIVA */}
            <div className="mb-3 h-1 w-24 mx-auto @min-[650px]:mx-0 rounded-full bg-[#03399E]" />

            <h3 className="mb-2 text-[1.9rem] sm:text-[2.2rem] font-bold text-[#03399E]">
              Biografía Profesional
            </h3>

            <p className="mb-3 text-[1.5rem] sm:text-[1.6rem] lg:text-[1.8rem] leading-[1.5] text-gray-700">
              La Dra. Ingrid Abreu es una profesional de la odontología
              comprometida con la excelencia en el cuidado de la salud
              bucodental y el bienestar integral de sus pacientes.
            </p>

            <p className="text-[1.5rem] sm:text-[1.6rem] lg:text-[1.8rem] leading-[1.5] text-gray-700">
              Su enfoque profesional se fundamenta en una atención
              personalizada, ética y humanizada, orientada a satisfacer
              las necesidades individuales de cada paciente. Su compromiso
              con la calidad y la vocación de servicio le permiten ofrecer
              una experiencia odontológica en un ambiente de confianza,
              seguridad y comodidad, promoviendo sonrisas saludables y
              contribuyendo a mejorar la calidad de vida de sus pacientes.
            </p>

          </div>

        </div>

        {/* SEPARADOR - MENOS ESPACIO VERTICAL */}
        <div className="my-4 sm:my-5 border-t border-blue-100" />

        {/* INFORMACIÓN PROFESIONAL */}
        <div className="grid grid-cols-1 @min-[420px]:grid-cols-2 gap-3 sm:gap-4">

          {informacion.map((item, index) => {
            const Icono = item.icono;

            return (
              <div
                key={index}
                className="
                  flex flex-col min-w-0 items-center justify-center
                  rounded-2xl border border-blue-100
                  bg-[#F4F8FC]
                  px-4 sm:px-6
                  py-3 sm:py-4
                  text-center
                  transition-all duration-300
                  hover:border-[#03399E]
                  hover:shadow-md
                  lg:hover:-translate-y-1
                "
              >

                {/* ICONO */}
                <div className="mb-2 flex h-[4.5rem] w-[4.5rem] sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-xl bg-blue-100">

                  <Icono className="text-[2.4rem] sm:text-[3rem] text-[#03399E]" />

                </div>

                {/* TÍTULO */}
                <h3 className="mb-2 text-[1.7rem] sm:text-[1.9rem] lg:text-[2rem] font-bold leading-tight text-[#03399E]">
                  {item.titulo}
                </h3>

                {/* DESCRIPCIÓN */}
                <p className="w-full max-w-[600px] text-[1.4rem] sm:text-[1.5rem] lg:text-[1.6rem] leading-normal text-gray-600">
                  {item.descripcion}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}