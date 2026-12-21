import { NextRequest, NextResponse } from "next/server";
import db from "../../lib/db";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "API de citas funcionando correctamente",
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // CAMPOS OBLIGATORIOS
    const campos = [
      "nombre",
      "telefono",
      "fecha",
      "servicio",
    ];

    if (
      !body ||
      campos.some(
        (campo) =>
          typeof body[campo] !== "string" ||
          !body[campo].trim()
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Completa los campos obligatorios.",
        },
        { status: 400 }
      );
    }

    // OBTENER DATOS DEL FORMULARIO
    const fullName = body.nombre.trim();
    const phone = body.telefono.trim();
    const appointmentDate = body.fecha.trim();
    const type = body.servicio.trim();

    const email =
      typeof body.correo === "string"
        ? body.correo.trim()
        : "";

    const message =
      typeof body.mensaje === "string"
        ? body.mensaje.trim()
        : "";

    // SEPARAR NOMBRE Y APELLIDO
    const nombres = fullName.split(/\s+/);
    const firstName = nombres[0];
    const lastName = nombres.slice(1).join(" ");

    // VALIDAR TELÉFONO
    if (phone.replace(/\D/g, "").length !== 10) {
      return NextResponse.json(
        {
          success: false,
          message: "El teléfono no es válido.",
        },
        { status: 400 }
      );
    }

    

    // VALIDAR CORREO SI FUE INTRODUCIDO
    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "El correo no es válido.",
        },
        { status: 400 }
      );
    }

    // SERVICIOS DENTALES PERMITIDOS
    const serviciosPermitidos = [
      "Evaluación odontológica",
      "Limpieza dental",
      "Ortodoncia",
      "Blanqueamiento dental",
      "Extracción dental",
      "Endodoncia",
      "Prótesis dental",
      "Odontopediatría",
      "Otro servicio",
    ];

    if (!serviciosPermitidos.includes(type)) {
      return NextResponse.json(
        {
          success: false,
          message: "El servicio seleccionado no es válido.",
        },
        { status: 400 }
      );
    }

    // VALIDAR FECHA
    const today = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "America/Santo_Domingo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    const fecha = new Date(
      `${appointmentDate}T00:00:00Z`
    );

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(appointmentDate) ||
      Number.isNaN(fecha.getTime()) ||
      fecha.toISOString().slice(0, 10) !== appointmentDate ||
      appointmentDate < today
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Selecciona una fecha válida.",
        },
        { status: 400 }
      );
    }

    // VALIDAR LONGITUD
    if (
      firstName.length > 255 ||
      lastName.length > 255 ||
      fullName.length > 255 ||
      phone.length > 255 ||
      email.length > 255 ||
      message.length > 255
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Uno de los campos supera los 255 caracteres.",
        },
        { status: 400 }
      );
    }

    // ID DE LA CLÍNICA DENTAL INGRID ABREU
    const USER_ID = 4;
    const COMPANY_ID = 4;

    // GUARDAR EN LA BASE DE DATOS
    const sql = `
      INSERT INTO APPOINTMENT_SCH.APP_APPOINTMENT_DETAIL_DIM (
        USER_ID,
        COMPANY_ID,
        FIRST_NAME,
        LAST_NAME,
        FULL_NAME,
        PHONE,
        EMAIL,
        CONSULTING_DATE,
        CONSULTING_TYPE,
        COMMENT,
        STATUS,
        CREATE_BY,
        CREATED_DATE,
        LAST_UPDATE_DATE
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `;

    await db.execute(sql, [
      USER_ID,
      COMPANY_ID,
      firstName,
      lastName,
      fullName,
      phone,
      email,
      `${appointmentDate} 00:00:00`,
      type,
      message,
      "ACTIVE",
      "SYSTEM",
    ]);

    console.log("Cita dental guardada correctamente.");

    return NextResponse.json(
      {
        success: true,
        message: "Cita guardada correctamente.",
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Error al guardar la cita:", error);

    return NextResponse.json(
      {
        success: false,
        message: "No se pudo guardar la cita.",
      },
      { status: 500 }
    );
  }
}