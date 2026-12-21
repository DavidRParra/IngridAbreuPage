import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

function SocialMedia() {

  const estiloBoton = `
    flex justify-center items-center
    bg-white text-[#03399e]
    text-[1.8rem] sm:text-[2rem] lg:text-[2.4rem]
    w-[3.8rem] h-[3.8rem]
    sm:w-[4.2rem] sm:h-[4.2rem]
    lg:w-16 lg:h-16
    rounded-full shadow-lg
    transition-all duration-300
    lg:hover:scale-110
    lg:hover:shadow-xl
    lg:hover:bg-[#03399e]
    lg:hover:text-white
    active:scale-95
  `;

  return (
    <div
      className="
        fixed z-30
        flex flex-col items-center
        gap-2 sm:gap-3
        bottom-[8rem] sm:bottom-[9rem] lg:bottom-25
        right-3 sm:right-5 lg:right-10
      "
    >

      {/* INSTAGRAM */}
      <Link
        href="https://www.instagram.com/clinicadentaldra.ingridabreu/"
        className={estiloBoton}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram de la clínica"
      >
        <FaInstagram />
      </Link>

      {/* FACEBOOK */}
      <Link
        href="https://www.facebook.com/profile.php?id=61566923373474"
        className={estiloBoton}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook de la clínica"
      >
        <FaFacebook />
      </Link>

      {/* WHATSAPP */}
      <Link
        href="https://api.whatsapp.com/send/?phone=18092425777&text&type=phone_number&app_absent=0"
        className={estiloBoton}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp />
      </Link>

    </div>
  );
}

export default SocialMedia;