// Real office options for Guadalajara Metro (Jalisco, MX)
// Fields used by the map: name, zone, state, lat, lon, rent (MXN/month), status ('new'|'used')
// Extra fields kept for future hovers/filters.
window.OFFICES = [
  {
    name: "Torre atria (Piso 3)",
    zone: "Av providencia",
    state: "Jalisco",
    lat: 20.7019964,
    lon: -103.3794711,
    rent: 156992,
    status: "new",                   // Obra Gris
    condition: "obra_gris",
    area_m2: 304,
    terrace_m2: 50.00,
    price_per_m2: 350,
    parking: 10,
    estado_raw: "Obra Gris",
    megacable: true,
    totalplay: true,
    adequation_level: 4,
    ac_monthly_mxn: 26667,
    link: "https://maps.app.goo.gl/wwJ4BZiRX4JrxMpK9"
  },
  {
    name: "Corporativo Diamante",
    zone: "Av Acuedicto esquina con Periferico",
    state: "Jalisco",
    lat: 20.72363579,
    lon: -103.4182057,
    rent: 160000,
    status: "new",                   // Obra Gris
    condition: "obra_gris",
    area_m2: 325,
    terrace_m2: 0,
    price_per_m2: 360,
    parking: 10,
    estado_raw: "Obra Gris",
    megacable: false,
    totalplay: true,
    adequation_level: 4,
    ac_monthly_mxn: 28509,
    link: "https://maps.app.goo.gl/yyoaQJYPBpePTk6NA"
  },
  {
    name: "Torre Intelsis (PWC)",
    zone: "Av. de las americas esq Brasilia",
    state: "Jalisco",
    lat: 20.70847219,
    lon: -103.3784738,
    rent: 203176,                    // iva+mtto
    status: "new",                   // obra gris
    condition: "obra_gris",
    area_m2: 407,
    terrace_m2: 30,
    price_per_m2: 350,
    parking: 10,
    estado_raw: "Obra gris",
    megacable: true,                 // “Highly likely (unconfirmed)”
    totalplay: true,
    adequation_level: 3,
    ac_monthly_mxn: 0 , //included with building
    link: "https://maps.app.goo.gl/4z5S6TDHUk94AbL88"
  },
  {
    name: "Torre Allius",
    zone: "Av. union y Agustin yañez",
    state: "Jalisco",
    lat: 20.66583144,
    lon: -103.3726962,
    rent: 122600,                    // iva+mtto
    status: "used",                  // Semi acondicionado
    condition: "semi_acondicionado",
    area_m2: 352,                    // “352m2 (114 m2 de Mezzanine incluidos)”
    terrace_m2: 0,
    price_per_m2: 251.5,
    parking: 10,
    estado_raw: "Semi acondicionado, Mezzanine.",
    megacable: true,
    totalplay: true,
    adequation_level: 3,
    ac_monthly_mxn: 30877,
    link: "https://maps.app.goo.gl/Syv5hPpeTG6V8pV76"
  },
  {
    name: "Torre Essentia (oficina 4)",
    zone: "Cirvunvalacion Alvarez Castillo y Mar caspio",
    state: "Jalisco",
    lat: 20.70170981,
    lon: -103.3672034,
    rent: 140145.48,                 // iva+mtto
    status: "new",                   // Obra gris (other options exist)
    condition: "obra_gris",
    area_m2: 272,
    terrace_m2: 61.72,
    price_per_m2: 350,
    parking: 6,
    estado_raw: "Obra gris (también opciones semi/acondicionado)",
    megacable: true,
    totalplay: true,
    adequation_level: 4,
    ac_monthly_mxn: 23860,
    link: "https://maps.app.goo.gl/1ReJLrxzEbg8eAmr8"
  },
  {
    name: "Av de las Rosas",
    zone: "Chapalita",
    state: "Jalisco",
    lat: 20.6583628,
    lon: -103.394507,
    rent: 109400,                    // iva+mtto
    status: "used",                  // Acondicionada
    condition: "acondicionada",
    area_m2: 404,
    terrace_m2: 76.54,
    price_per_m2: 222.7,
    parking: 5,
    estado_raw: "Acondicionada",
    megacable: true,
    totalplay: true,
    adequation_level: 2,
    ac_monthly_mxn: 35439,
    link: "https://maps.app.goo.gl/xNYRDKkoXnuNUYPo6"
  },
  
  {
    name: "Complejo comercial Terranova",
    zone: "Av terranova esq Eulogio parra",
    state: "Jalisco",
    lat: 20.68765453,
    lon: -103.3868163,
    rent: 104440,                    // iva y mtto
    status: "new",                   // you said “the last office is new”
    condition: "acondicionada",
    area_m2: 390,
    terrace_m2: 7.5,
    price_per_m2: 216,
    parking: 2,
    estado_raw: "Acondicionada",
    megacable: true,
    totalplay: true,
    adequation_level: 1,
    ac_monthly_mxn: 34211,
    link: "https://maps.app.goo.gl/gjibJ2KJQEMkp1oY8"
  }
];

// Enrich: compute renovation from adequation level and total as rent + AC + renovation
(() => {
  const rows = Array.isArray(window.OFFICES) ? window.OFFICES : [];
  const ADEQ_COSTS_MXN = { 1:0.25e6, 2: 0.5e6, 3: 0.8e6, 4: 1.5e6 };
  const MONTHS = 60;
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i] || {};
    const lvl = Math.trunc(Number(r.adequation_level) || 1);
    const base = ADEQ_COSTS_MXN[lvl] || 0;
    r.renovation_prorated_monthly_mxn = Math.round(base / MONTHS);
    const rent = Number(r.rent) || 0;
    const ac = Number(r.ac_monthly_mxn) || 0;
    const reno = Number(r.renovation_prorated_monthly_mxn) || 0;
    r.total_monthly_mxn = rent + ac + reno;
  }
})();
