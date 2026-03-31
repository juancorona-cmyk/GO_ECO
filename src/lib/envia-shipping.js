/**
 * Envia.com Shipping API – Servicio de cotización multi-carrier.
 *
 * Conecta con la API de Envia.com para obtener tarifas reales de
 * FedEx, DHL, Estafeta y otros carriers en México y Latinoamérica.
 *
 * Docs: https://docs.envia.com/docs/ecommerce-checkout
 * Rate endpoint: POST /ship/rate/ (un carrier por request)
 *
 * Variables de entorno requeridas:
 *   ENVIA_API_TOKEN   – Bearer token (sandbox o producción)
 *   ENVIA_ENV         – "sandbox" | "production"  (default: sandbox)
 */

import "dotenv/config";

const ENVIA_ENV = process.env.ENVIA_ENV || import.meta.env?.ENVIA_ENV || "sandbox";

const BASE_URL =
  ENVIA_ENV === "production"
    ? "https://api.envia.com"
    : "https://api-test.envia.com";

const TOKEN =
  process.env.ENVIA_API_TOKEN || import.meta.env?.ENVIA_API_TOKEN || "";

// ── Dirección de origen fija (almacén) ──────────────────────────
const WAREHOUSE_ORIGIN = {
  name: "Almacén GO",
  company: "GO Ecomers",
  phone: "+52 3312345678",
  street: "Av. Francisco I. Madero Pte. #3349",
  city: "Morelia",
  state: "MI",
  country: "MX",
  postalCode: "58148",
};

// ── Mapeo de estados México → códigos ISO ───────────────────────
const STATE_CODES = {
  aguascalientes: "AG", baja_california: "BC", "baja california": "BC",
  "baja california sur": "BS", campeche: "CM", chiapas: "CS",
  chihuahua: "CH", coahuila: "CO", colima: "CL",
  "ciudad de méxico": "CMX", "ciudad de mexico": "CMX", cdmx: "CMX",
  durango: "DG", "estado de méxico": "EM", "estado de mexico": "EM",
  guanajuato: "GT", guerrero: "GR", hidalgo: "HG",
  jalisco: "JA", michoacán: "MI", michoacan: "MI",
  morelos: "MO", nayarit: "NA", "nuevo león": "NL", "nuevo leon": "NL",
  oaxaca: "OA", puebla: "PU", querétaro: "QE", queretaro: "QE",
  "quintana roo": "QR", "san luis potosí": "SL", "san luis potosi": "SL",
  sinaloa: "SI", sonora: "SO", tabasco: "TB",
  tamaulipas: "TM", tlaxcala: "TL", veracruz: "VE",
  yucatán: "YU", yucatan: "YU", zacatecas: "ZA",
};

// ── Mapeo de estados US → códigos ISO 2 letras ─────────────────
const US_STATE_CODES = {
  alabama: "AL", alaska: "AK", arizona: "AZ", arkansas: "AR",
  california: "CA", colorado: "CO", connecticut: "CT", delaware: "DE",
  florida: "FL", georgia: "GA", hawaii: "HI", idaho: "ID",
  illinois: "IL", indiana: "IN", iowa: "IA", kansas: "KS",
  kentucky: "KY", louisiana: "LA", maine: "ME", maryland: "MD",
  massachusetts: "MA", michigan: "MI", minnesota: "MN", mississippi: "MS",
  missouri: "MO", montana: "MT", nebraska: "NE", nevada: "NV",
  "new hampshire": "NH", "new jersey": "NJ", "new mexico": "NM",
  "new york": "NY", "north carolina": "NC", "north dakota": "ND",
  ohio: "OH", oklahoma: "OK", oregon: "OR", pennsylvania: "PA",
  "rhode island": "RI", "south carolina": "SC", "south dakota": "SD",
  tennessee: "TN", texas: "TX", utah: "UT", vermont: "VT",
  virginia: "VA", washington: "WA", "west virginia": "WV",
  wisconsin: "WI", wyoming: "WY",
  "district of columbia": "DC", "puerto rico": "PR",
};

function resolveStateCode(stateInput, countryCode = "MX") {
  if (!stateInput) return countryCode === "MX" ? "JA" : "";
  const clean = stateInput.trim().toLowerCase();
  // Si ya es código de 2 letras, devolver directo
  if (clean.length === 2) return clean.toUpperCase();
  // Intentar resolver por mapas según país
  if (countryCode === "MX") {
    if (clean.length === 3) return clean.toUpperCase();
    return STATE_CODES[clean] || stateInput.trim().slice(0, 3).toUpperCase();
  }
  if (countryCode === "US") {
    return US_STATE_CODES[clean] || stateInput.trim().slice(0, 2).toUpperCase();
  }
  // Otros países: devolver primeras 2-3 letras
  return stateInput.trim().slice(0, 2).toUpperCase();
}

// ── Mapeo de países (nombre/código) → ISO 2 ─────────────────────
const COUNTRY_CODES = {
  mx: "MX", mexico: "MX", méxico: "MX",
  us: "US", usa: "US", "united states": "US", "estados unidos": "US",
  ca: "CA", canada: "CA", canadá: "CA",
  gt: "GT", guatemala: "GT",
  bz: "BZ", belize: "BZ", belice: "BZ",
  sv: "SV", "el salvador": "SV",
  hn: "HN", honduras: "HN",
  ni: "NI", nicaragua: "NI",
  cr: "CR", "costa rica: ": "CR",
  pa: "PA", panama: "PA", panamá: "PA",
  cu: "CU", cuba: "CU",
  do: "DO", "republica dominicana": "DO", "república dominicana": "DO",
  ht: "HT", haiti: "HT", haití: "HT",
  jm: "JM", jamaica: "JM",
  pr: "PR", "puerto rico": "PR",
  co: "CO", colombia: "CO",
  ve: "VE", venezuela: "VE",
  ec: "EC", ecuador: "EC",
  pe: "PE", peru: "PE", perú: "PE",
  bo: "BO", bolivia: "BO",
  cl: "CL", chile: "CL",
  ar: "AR", argentina: "AR",
  uy: "UY", uruguay: "UY",
  py: "PY", paraguay: "PY",
  br: "BR", brasil: "BR", brazil: "BR",
  gy: "GY", guyana: "GY",
  sr: "SR", surinam: "SR", suriname: "SR",
};

const CARRIERS_DOMESTIC     = ["fedex", "dhl", "estafeta", "redpack"];
const CARRIERS_INTERNATIONAL = ["fedex", "dhl", "ups"];

function resolveCountryCode(input) {
  if (!input) return "MX";
  const clean = String(input).trim().toLowerCase();
  // si ya es código ISO de 2 letras coincide en el mapa
  return COUNTRY_CODES[clean] || clean.toUpperCase().slice(0, 2);
}

function carriersForCountry(countryCode) {
  return countryCode === "MX" ? CARRIERS_DOMESTIC : CARRIERS_INTERNATIONAL;
}

/**
 * Estima el peso total. Usa el campo `peso` del item si existe, si no 0.5 kg por unidad.
 */
function estimateWeight(items) {
  return items.reduce((sum, i) => {
    const unitWeight = (i.peso && Number(i.peso) > 0) ? Number(i.peso) : 0.5;
    return sum + (i.cantidad || 1) * unitWeight;
  }, 0);
}

/**
 * Arma el objeto packages para el request de Envia.
 */
function buildPackages(items) {
  const totalWeight = Math.max(estimateWeight(items), 0.5);
  const totalValue = items.reduce((s, i) => s + (i.subtotal || 0), 0);

  return [
    {
      type: "box",
      content: "Productos e-commerce",
      amount: 1,
      declaredValue: Math.round(totalValue),
      lengthUnit: "CM",
      weightUnit: "KG",
      weight: Number(totalWeight.toFixed(2)),
      dimensions: { length: 30, width: 25, height: 15 },
    },
  ];
}

/**
 * Logos / iconos de carriers conocidos.
 */
const CARRIER_META = {
  fedex: { icon: "📦", color: "#4D148C", label: "FedEx" },
  dhl: { icon: "📮", color: "#FFCC00", label: "DHL" },
  estafeta: { icon: "🚚", color: "#00529B", label: "Estafeta" },
  ups: { icon: "📫", color: "#351C15", label: "UPS" },
  redpack: { icon: "📦", color: "#E31E26", label: "Redpack" },
  "99minutos": { icon: "⚡", color: "#00C4B3", label: "99 Minutos" },
  paquetexpress: { icon: "🚛", color: "#0054A6", label: "Paquetexpress" },
};

function getCarrierMeta(carrier) {
  const key = String(carrier || "").toLowerCase();
  return CARRIER_META[key] || { icon: "📦", color: "#666", label: carrier };
}

/**
 * Cotiza tarifas de envío con la API de Envia.com.
 *
 * @param {{ calle: string, ciudad: string, estado: string, cp: string, pais?: string, nombre?: string }} destino
 * @param {{ cantidad: number, precioUnitario: number, subtotal: number, peso?: number }[]} items
 * @returns {Promise<{ success: boolean, opciones: object[], error?: string }>}
 */
export async function cotizarEnvioEnvia(destino, items) {
  if (!TOKEN) {
    return {
      success: false,
      opciones: [],
      error: "ENVIA_API_TOKEN no configurado. Agrega tu token de Envia.com.",
    };
  }

  const countryCode = resolveCountryCode(destino.pais || "MX");

  const destination = {
    name: destino.nombre || "Cliente",
    phone: destino.telefono || "+52 0000000000",
    street: destino.calle || "Sin calle",
    city: destino.ciudad || "",
    state: resolveStateCode(destino.estado, countryCode),
    country: countryCode,
    postalCode: String(destino.cp || "00000"),
  };

  const packages = buildPackages(items);
  const carriers = carriersForCountry(countryCode);

  console.log(`[envia] cotizando destino: CP=${destination.postalCode} ciudad=${destination.city} estado=${destination.state} país=${countryCode}`);
  console.log(`[envia] token (primeros 8): ${TOKEN.slice(0,8)}... env=${ENVIA_ENV} url=${BASE_URL}`);

  // Cotizar todos los carriers en paralelo
  const ratePromises = carriers.map((carrier) => {
    const body = {
      origin: WAREHOUSE_ORIGIN,
      destination,
      packages,
      shipment: { type: 1, carrier },
    };
    console.log(`[envia] POST /ship/rate/ carrier=${carrier}`, JSON.stringify(body));
    return fetch(`${BASE_URL}/ship/rate/`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })
      .then(async (r) => {
        const text = await r.text();
        console.log(`[envia] carrier=${carrier} status=${r.status} body=${text.slice(0,500)}`);
        try { return { carrier, data: JSON.parse(text), status: r.status }; }
        catch { return { carrier, error: `status ${r.status}: ${text.slice(0,200)}` }; }
      })
      .catch((err) => ({ carrier, error: String(err.message || err) }));
  });

  const results = await Promise.allSettled(ratePromises);

  const opciones = [];
  const debugErrors = [];

  for (const result of results) {
    if (result.status !== "fulfilled") continue;
    const { carrier, data, error, status } = result.value;
    if (error) {
      debugErrors.push({ carrier, error });
      console.warn(`[envia] ${carrier} error:`, error);
      continue;
    }
    if (!data?.data?.length) {
      const msg = data?.message || data?.error || data?.errors || JSON.stringify(data).slice(0,200);
      debugErrors.push({ carrier, error: msg, status });
      console.warn(`[envia] ${carrier} sin opciones. respuesta:`, msg);
      continue;
    }

    for (const rate of data.data) {
      const meta = getCarrierMeta(rate.carrier || carrier);
      opciones.push({
        id: `${(rate.carrier || carrier).toLowerCase()}_${(rate.service || "standard").toLowerCase()}`,
        carrier: (rate.carrier || carrier).toLowerCase(),
        carrierLabel: meta.label,
        carrierIcon: meta.icon,
        carrierColor: meta.color,
        service: rate.service || "standard",
        serviceDescription: rate.serviceDescription || rate.service || "",
        deliveryEstimate: rate.deliveryEstimate || "",
        deliveryDate: rate.deliveryDate?.date || null,
        deliveryDays: rate.deliveryDate?.dateDifference || null,
        totalPrice: Number(parseFloat(rate.totalPrice || 0).toFixed(2)),
        currency: rate.currency || "MXN",
      });
    }
  }

  // Ordenar por precio
  opciones.sort((a, b) => a.totalPrice - b.totalPrice);

  console.log(`[envia] resultado: ${opciones.length} opciones, ${debugErrors.length} errores`);
  if (debugErrors.length) console.log("[envia] errores por carrier:", JSON.stringify(debugErrors));

  return {
    success: true,
    opciones,
    _debug: debugErrors.length ? debugErrors : undefined,
  };
}

/**
 * Genera la etiqueta de envío después del pago.
 *
 * @param {{ calle, ciudad, estado, cp, nombre, telefono }} destino
 * @param {object[]} items
 * @param {string} carrier
 * @param {string} service
 * @returns {Promise<{ success: boolean, data?: object, error?: string }>}
 */
export async function generarEtiquetaEnvia(destino, items, carrier, service) {
  if (!TOKEN) {
    return { success: false, error: "ENVIA_API_TOKEN no configurado" };
  }

  const countryCode = resolveCountryCode(destino.pais || "MX");

  const destination = {
    name: destino.nombre || "Cliente",
    phone: destino.telefono || "+52 0000000000",
    street: destino.calle || "Sin calle",
    city: destino.ciudad || "",
    state: resolveStateCode(destino.estado, countryCode),
    country: countryCode,
    postalCode: String(destino.cp || "00000"),
  };

  const packages = buildPackages(items);

  try {
    const res = await fetch(`${BASE_URL}/ship/generate/`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        origin: WAREHOUSE_ORIGIN,
        destination,
        packages,
        shipment: { type: 1, carrier, service },
      }),
    });

    const json = await res.json();

    if (!res.ok || !json.data?.length) {
      return {
        success: false,
        error: json.error || json.message || "No se pudo generar la etiqueta",
      };
    }

    const shipment = json.data[0];
    return {
      success: true,
      data: {
        trackingNumber: shipment.trackingNumber,
        labelUrl: shipment.label,
        trackUrl: shipment.trackUrl,
        price: shipment.totalPrice,
        carrier,
        service,
      },
    };
  } catch (err) {
    return { success: false, error: String(err.message || err) };
  }
}
