"use client";

import { useState } from "react";
import NavBar from "./NavBar";

function PageLayout({ children }: { children: React.ReactNode }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <div
      className={`
        grid flex-1 w-full min-w-0
        grid-cols-1
        grid-rows-[auto_1fr]
        ${
          menuAbierto
            ? "lg:grid-cols-[25rem_minmax(0,1fr)]"
            : "lg:grid-cols-1"
        }
      `}
    >

      {/* BARRA DE NAVEGACIÓN */}
      <NavBar
        menuAbierto={menuAbierto}
        setMenuAbierto={setMenuAbierto}
      />

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex flex-col w-full min-w-0 min-h-0">
        {children}
      </main>

    </div>
  );
}

export default PageLayout;