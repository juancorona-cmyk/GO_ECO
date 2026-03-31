/**
 * Paquetexpress API – Cotización y generación de guías.
 *
 * Paquetexpress es ideal para carga pesada / industrial en México.
 * Sus tarifas son significativamente más baratas que FedEx/DHL para
 * envíos de +5 kg.
 *
 * API Docs: https://developers.paquetexpress.com.mx
 * Cotización:  POST /api/v1/services/quotation
 * Guía:        POST /api/v1/services/shipments
 *
 * Variables de entorno requeridas:
 *   PAQUETEXPRESS_USER     – usuario API
 *   PAQUETEXPRESS_PASSWORD – contraseña API
 *   PAQUETEXPRESS_CLIENT_ID – número de cliente
 *   PAQUETEXPRESS_ENV      – "sandbox" | "production" (default: sandbox)
 */

import "dotenv/config";

const PE_ENV =
  process.env.PAQUETEXPRESS_ENV ||
  import.meta.env?.PAQUETEXPRESS_ENV ||
  "sandbox";

const BASE_URL =
  PE_ENV === "production"
    ? "https://cc.paquetexpress.com.mx/WsQuotation"
    : "https://cc-test.paquetexpress.com.mx/WsQuotation";

const PE_USER =
  process.env.PAQUETEXPRESS_USER ||
  import.meta.env?.PAQUETEXPRESS_USER ||
  "";

const PE_PASS =
  process.env.PAQUETEXPRESS_PASSWORD ||
  import.meta.env?.PAQUETEXPRESS_PASSWORD ||
  "";

const PE_CLIENT =
  process.env.PAQUETEXPRESS_CLIENT_ID ||
  import.meta.env?.PAQUETEXPRESS_CLIENT_ID ||
  "";

// ── Dirección de origen fija (almacén) ──────────────────────────
const ORIGIN_CP = "58148"; // Morelia, Michoacán

/**
 * Estima el peso total del envío.
 */
function estimateWeight(items) {
  return items.reduce((sum, i) => {
    const unitWeight = i.peso && Number(i.peso) > 0 ? Number(i.peso) : 0.5;
    return sum + (i.cantidad || 1) * unitWeight;
  }, 0);
}

/**
 * Calcula el peso volumétrico (L × W × H / 5000).
 * Paquetexpress usa el mayor entre peso real y volumétrico.
 */
function volumetricWeight(length, width, height) {
  return (length * width * height) / 5000;
}

/**
 * Genera el token de autenticación Basic.
 */
function getAuthHeader() {
  const credentials = Buffer.from(`${PE_USER}:${PE_PASS}`).toString("base64");
  return `Basic ${credentials}`;
}

/**
 * Cotiza envío con Paquetexpress.
 *
 * @param {{ cp: string }} destino – mínimo el código postal destino
 * @param {{ cantidad: number, precioUnitario: number, subtotal: number, peso?: number }[]} items
 * @returns {Promise<{ success: boolean, opciones: object[], error?: string }>}
 */
export async function cotizarPaquetexpress(destino, items) {
  if (!PE_USER || !PE_PASS || !PE_CLIENT) {
    return {
      success: false,
      opciones: [],
      error: "PAQUETEXPRESS credenciales no configuradas.",
    };
  }

  const totalWeight = Math.max(estimateWeight(items), 0.5);
  // Dimensiones por defecto para un paquete genérico industrial
  const length = 50;
  const width = 40;
  const height = 30;
  const volWeight = volumetricWeight(length, width, height);
  const billableWeight = Math.max(totalWeight, volWeight);
  const totalValue = items.reduce((s, i) => s + (i.subtotal || 0), 0);

  const requestBody = {
    header: {
      user: PE_USER,
      password: PE_PASS,
      clientId: PE_CLIENT,
    },
    shipment: {
      originZipCode: ORIGIN_CP,
      destinationZipCode: String(destino.cp || "00000"),
      weight: Number(billableWeight.toFixed(2)),
      length,
      width,
      height,
      declaredValue: Math.round(totalValue),
      quantity: 1,
    },
  };

  console.log(
    `[paquetexpress] cotizando: origen=${ORIGIN_CP} destino=${destino.cp} peso=${billableWeight.toFixed(2)}kg`
  );

  try {
    const res = await fetch(`${BASE_URL}/api/v1/services/quotation`, {
      method: "POST",
      headers: {
        Authorization: getAuthHeader(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    const text = await res.text();
    console.log(
      `[paquetexpress] status=${res.status} body=${text.slice(0, 500)}`
    );

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return {
        success: false,
        opciones: [],
        error: `Paquetexpress respuesta inválida: ${text.slice(0, 200)}`,
      };
    }

    if (!res.ok) {
      return {
        success: false,
        opciones: [],
        error:
          data?.message || data?.error || `HTTP ${res.status}`,
      };
    }

    // La respuesta tiene un array de servicios disponibles
    const services = data?.services || data?.data || [];
    if (!Array.isArray(services) || services.length === 0) {
      // Paquetexpress puede devolver un solo objeto en vez de array
      const single = data?.totalAmount || data?.total;
      if (single) {
        return {
          success: true,
          opciones: [
            {
              id: "paquetexpress_terrestre",
              carrier: "paquetexpress",
              carrierLabel: "Paquetexpress",
              carrierIcon: "🚛",
              carrierColor: "#0054A6",
              service: "terrestre",
              serviceDescription: "Envío terrestre económico",
              deliveryEstimate: data?.deliveryDays
                ? `${data.deliveryDays} días hábiles`
                : "3-7 días hábiles",
              deliveryDate: null,
              deliveryDays: data?.deliveryDays || null,
              totalPrice: Number(parseFloat(single).toFixed(2)),
              currency: "MXN",
            },
          ],
        };
      }

      return {
        success: false,
        opciones: [],
        error: "Sin servicios disponibles para esa ruta",
      };
    }

    const opciones = services.map((svc) => {
      const serviceId = String(
        svc.serviceId || svc.service || svc.code || "terrestre"
      ).toLowerCase();
      const price = Number(
        parseFloat(svc.totalAmount || svc.total || svc.price || 0).toFixed(2)
      );
      const days = svc.deliveryDays || svc.estimatedDays || svc.days || null;
      return {
        id: `paquetexpress_${serviceId}`,
        carrier: "paquetexpress",
        carrierLabel: "Paquetexpress",
        carrierIcon: "🚛",
        carrierColor: "#0054A6",
        service: serviceId,
        serviceDescription:
          svc.serviceDescription || svc.description || svc.name || serviceId,
        deliveryEstimate: days ? `${days} días hábiles` : "3-7 días hábiles",
        deliveryDate: svc.deliveryDate || null,
        deliveryDays: days,
        totalPrice: price,
        currency: "MXN",
      };
    });

    opciones.sort((a, b) => a.totalPrice - b.totalPrice);

    console.log(`[paquetexpress] ${opciones.length} opciones encontradas`);
    return { success: true, opciones };
  } catch (err) {
    console.error("[paquetexpress] error:", err);
    return {
      success: false,
      opciones: [],
      error: String(err.message || err),
    };
  }
}

/**
 * Genera guía de envío con Paquetexpress.
 *
 * @param {{ calle, ciudad, estado, cp, nombre, telefono }} destino
 * @param {object[]} items
 * @param {string} service – tipo de servicio (e.g. "terrestre")
 * @returns {Promise<{ success: boolean, data?: object, error?: string }>}
 */
export async function generarGuiaPaquetexpress(destino, items, service) {
  if (!PE_USER || !PE_PASS || !PE_CLIENT) {
    return { success: false, error: "PAQUETEXPRESS credenciales no configuradas." };
  }

  const totalWeight = Math.max(estimateWeight(items), 0.5);
  const totalValue = items.reduce((s, i) => s + (i.subtotal || 0), 0);

  const requestBody = {
    header: {
      user: PE_USER,
      password: PE_PASS,
      clientId: PE_CLIENT,
    },
    shipment: {
      originZipCode: ORIGIN_CP,
      destinationZipCode: String(destino.cp || "00000"),
      weight: Number(totalWeight.toFixed(2)),
      length: 50,
      width: 40,
      height: 30,
      declaredValue: Math.round(totalValue),
      quantity: 1,
      service: service || "terrestre",
    },
    origin: {
      name: "Almacén GO",
      company: "GO Ecomers",
      phone: "+52 3312345678",
      street: "Av. Francisco I. Madero Pte. #3349",
      city: "Morelia",
      state: "MI",
      zipCode: ORIGIN_CP,
    },
    destination: {
      name: destino.nombre || "Cliente",
      phone: destino.telefono || "+52 0000000000",
      street: destino.calle || "Sin calle",
      city: destino.ciudad || "",
      state: destino.estado || "",
      zipCode: String(destino.cp || "00000"),
    },
  };

  console.log(
    `[paquetexpress] generando guía: destino CP=${destino.cp} servicio=${service}`
  );

  try {
    const res = await fetch(`${BASE_URL}/api/v1/services/shipments`, {
      method: "POST",
      headers: {
        Authorization: getAuthHeader(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    const json = await res.json();
    console.log(
      `[paquetexpress] guía status=${res.status}`,
      JSON.stringify(json).slice(0, 300)
    );

    if (!res.ok) {
      return {
        success: false,
        error: json?.message || json?.error || `HTTP ${res.status}`,
      };
    }

    const trackingNumber =
      json?.trackingNumber ||
      json?.data?.trackingNumber ||
      json?.guideNumber ||
      "PENDIENTE";
    const labelUrl =
      json?.labelUrl || json?.data?.label || json?.pdfUrl || null;

    return {
      success: true,
      data: {
        trackingNumber,
        labelUrl,
        trackUrl: json?.trackUrl || null,
        price: json?.totalAmount || json?.total || null,
        carrier: "paquetexpress",
        service: service || "terrestre",
      },
    };
  } catch (err) {
    console.error("[paquetexpress] error generando guía:", err);
    return { success: false, error: String(err.message || err) };
  }
}
