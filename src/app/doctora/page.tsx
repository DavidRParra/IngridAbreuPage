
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
 <section className="flex flex-1 w-full min-h-[calc(100dvh-110px)] items-center justify-center bg-[#F4F8FA] px-5 py-6 lg:px-12">
    
      {/* CONTENEDOR PRINCIPAL */}
      <div className="w-full max-w-[1050px] rounded-2xl border border-blue-100 bg-white p-5 shadow-md md:p-8">

        {/* PERFIL DE LA DOCTORA */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[35%_1fr] lg:gap-12">

          {/* FOTOGRAFÍA */}
      <div className="relative mx-auto h-[280px] w-full max-w-[300px] overflow-hidden rounded-2xl bg-blue-50 lg:h-[340px]">
            <Image
              src="/IngridAbreu.jpg"
              alt="Dra. Ingrid Abreu"
              fill
              sizes="(max-width: 1024px) 100vw, 400px"
              className="object-cover object-top"
            />
          </div>

          {/* INFORMACIÓN DE LA DOCTORA */}
          <div className="flex flex-col justify-center">

            <span className="mb-3 text-base font-semibold uppercase tracking-[3px] text-[#009DCE]">
              Perfil profesional
            </span>

            <h1 className="mb-3 text-4xl font-bold text-[#03399E] lg:text-5xl">
              Dra. Ingrid Abreu
            </h1>

            <h2 className="mb-6 text-xl font-medium text-gray-500 lg:text-2xl">
              Profesional de la odontología
            </h2>

            {/* LÍNEA DECORATIVA */}
            <div className="mb-6 h-1 w-24 rounded-full bg-[#03399E]" />

            <h3 className="mb-4 text-2xl font-bold text-[#03399E]">
              Biografía profesional
            </h3>

            <p className="mb-4 text-lg leading-[1.9] text-gray-700">
              La Dra. Ingrid Abreu forma parte de la Clínica
              Dental Dra. Ingrid Abreu, un centro comprometido
              con el cuidado de la salud bucodental y el
              bienestar de sus pacientes.
            </p>

            <p className="text-lg leading-[1.9] text-gray-700">
              La atención profesional, personalizada y humana
              constituye una parte fundamental del compromiso
              de la clínica con cada paciente.
            </p>

          </div>
        </div>

        {/* SEPARADOR */}
        <div className="my-6 border-t border-blue-100" />

        {/* INFORMACIÓN PROFESIONAL */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

          {informacion.map((item, index) => {
            const Icono = item.icono;

            return (
              <div
                key={index}
                className="flex flex-col items-center rounded-2xl border border-blue-100 bg-[#F4F8FC] px-5 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#03399E] hover:shadow-md"
              >

                {/* ICONO */}
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-blue-100">
                  <Icono className="text-3xl text-[#03399E]" />
                </div>

                {/* TÍTULO */}
                <h3 className="mb-3 text-xl font-bold text-[#03399E] lg:text-2xl">
                  {item.titulo}
                </h3>

                {/* DESCRIPCIÓN */}
                <p className="max-w-[450px] text-base leading-relaxed text-gray-600 lg:text-lg">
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
