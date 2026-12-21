function FooterPage() {
  return (
    <footer className="w-full shrink-0 flex items-center justify-center px-4 py-4 md:px-6 bg-gray-800 text-white z-20">
      <p className="text-center text-[1.1rem] sm:text-[1.2rem] md:text-[1.4rem] leading-relaxed">
        © {new Date().getFullYear()} Clínica Dental Dra. Ingrid Abreu.
        Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default FooterPage;