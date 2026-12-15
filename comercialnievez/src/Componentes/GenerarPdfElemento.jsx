import { Document, View, Page, Text, Image, StyleSheet } from "@react-pdf/renderer";

const C = {
  navy: "#1b2540",
  gold: "#b8913a",
  label: "#5b6b8c",
  text: "#222222",
  border: "#d9dce3",
  cream: "#fbf3e4",
  rowAlt: "#f3f5f9",
  muted: "#7a8499",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 30,
    paddingHorizontal: 38,
    paddingBottom: 60,
    fontSize: 8,
    fontFamily: "Helvetica",
    color: C.text,
  },

  /* Encabezado */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingBottom: 12,
    borderBottomWidth: 1.5,
    borderBottomColor: C.gold,
  },
  headerLeft: { flexDirection: "row", flex: 1 },
  logoBox: {
    width: 62,
    height: 62,
    borderWidth: 1,
    borderColor: C.border,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: { width: 56, height: 56, objectFit: "contain" },
  empresa: { fontSize: 15, fontFamily: "Helvetica-Bold", color: C.navy, marginBottom: 3 },
  propietario: { fontSize: 8, color: C.label, marginBottom: 5 },
  info: { fontSize: 6.5, color: C.label, marginBottom: 2 },

  /* Caja de boleta */
  caja: { width: 150, borderWidth: 1, borderColor: C.navy },
  cajaHead: { backgroundColor: C.navy, paddingVertical: 5, alignItems: "center" },
  cajaHeadText: { color: "#ffffff", fontSize: 6.5, fontFamily: "Helvetica-Bold", letterSpacing: 0.5 },
  cajaBody: { alignItems: "center", paddingVertical: 8 },
  numero: { fontSize: 14, fontFamily: "Helvetica-Bold", color: C.gold, marginBottom: 3 },
  fecha: { fontSize: 6.5, color: C.label },
  qr: { width: 52, height: 52, marginTop: 6 },

  /* Secciones */
  seccion: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: C.navy,
    marginTop: 18,
    marginBottom: 6,
    textTransform: "uppercase",
  },

  /* Grillas */
  grilla: { borderWidth: 1, borderColor: C.border },
  filas: { flexDirection: "row" },
  filaBorde: { borderBottomWidth: 1, borderBottomColor: C.border },
  celda: { flex: 1, paddingVertical: 6, paddingHorizontal: 10, minHeight: 34 },
  celdaBorde: { borderRightWidth: 1, borderRightColor: C.border },
  etiqueta: {
    fontSize: 5.5,
    fontFamily: "Helvetica-Bold",
    color: C.label,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  valor: { fontSize: 8, color: C.text },

  /* Tabla */
  thRow: { flexDirection: "row", backgroundColor: C.navy, paddingVertical: 6, paddingHorizontal: 6 },
  th: { color: "#ffffff", fontSize: 6.5, fontFamily: "Helvetica-Bold", textTransform: "uppercase" },
  tdRow: { flexDirection: "row", paddingVertical: 7, paddingHorizontal: 6, backgroundColor: C.rowAlt },
  td: { fontSize: 7, color: C.text },
  tdAzul: { fontSize: 7, color: C.navy, fontFamily: "Helvetica-Bold" },
  cNum: { width: "8%" },
  cProd: { width: "22%" },
  cCant: { width: "20%" },
  cUnid: { width: "16%" },
  cBolsa: { width: "16%" },
  cTotal: { width: "18%" },

  /* Total */
  total: {
    flexDirection: "row",
    backgroundColor: C.cream,
    marginTop: 14,
    paddingVertical: 9,
    paddingHorizontal: 10,
  },
  totalText: { fontSize: 7.5, fontFamily: "Helvetica-Bold", color: C.navy },

  /* Firmas */
  firmas: {
    position: "absolute",
    left: 38,
    right: 38,
    bottom: 80,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  firma: {
    width: "30%",
    borderTopWidth: 1.5,
    borderTopColor: C.muted,
    paddingTop: 5,
    alignItems: "center",
  },
  firmaText: { fontSize: 5.5, fontFamily: "Helvetica-Bold", color: C.label, textTransform: "uppercase" },

  /* Pie */
  pie: {
    position: "absolute",
    left: 38,
    right: 38,
    bottom: 28,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1.5,
    borderTopColor: C.gold,
    paddingTop: 6,
  },
  pieText: { fontSize: 6, color: C.muted },
});

/* Celda reutilizable dentro del mismo archivo */
const Campo = ({ label, value, last }) => (
  <View style={[styles.celda, !last && styles.celdaBorde]}>
    <Text style={styles.etiqueta}>{label}</Text>
    <Text style={styles.valor}>{value ?? ""}</Text>
  </View>
);

/* Datos fijos de la empresa */
const EMPRESA = {
  nombre: "COMERCIAL NIEVEZ",
  propietario: "RONALD PEREDO",
  direccion: "KM.9 DOBLE VIA LA GUARDIA AV. MAPAIZO",
  contacto: "CEL: 69546420 / 69513668 • SANTA CRUZ - BOLIVIA",
};

/* Formatea un peso: 35550 -> "35.550,00 Kg" */
const kg = (v) => {
  const n = Number(v);
  if (v === "" || v == null || Number.isNaN(n)) return "";
  return `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Kg`;
};

export default function GenerarPdfElemento({ idelemento, listaelementos, logo, qr }) {
  const e = listaelementos?.find((p) => p.id === idelemento);

  if (!e) {
    return (
      <Document>
        <Page size="A4" style={styles.page}>
          <Text>No se encontró el elemento.</Text>
        </Page>
      </Document>
    );
  }

  const numero = `REC-${String(e.id).padStart(3, "0")}`;
  const emitido = new Date().toLocaleString("es-BO");
  const neto = Number(e.pesoneto);
  const netoTexto = Number.isNaN(neto) ? "" : neto.toFixed(2);

  return (
    <Document title={`Boleta ${numero}`}>
      <Page size="A4" style={styles.page}>
        {/* Encabezado */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoBox}>
              {logo && <Image src={logo} style={styles.logo} />}
            </View>
            <View>
              <Text style={styles.empresa}>{EMPRESA.nombre}</Text>
              <Text style={styles.propietario}>{EMPRESA.propietario}</Text>
              <Text style={styles.info}>{EMPRESA.direccion}</Text>
              <Text style={styles.info}>{EMPRESA.contacto}</Text>
            </View>
          </View>

          <View style={styles.caja}>
            <View style={styles.cajaHead}>
              <Text style={styles.cajaHeadText}>BOLETA DE RECEPCION</Text>
            </View>
            <View style={styles.cajaBody}>
              <Text style={styles.numero}>N° {numero}</Text>
              <Text style={styles.fecha}>{e.fecha}</Text>
              {qr && <Image src={qr} style={styles.qr} />}
            </View>
          </View>
        </View>

        {/* Proveedor y transporte */}
        <Text style={styles.seccion}>Datos del proveedor y transporte</Text>
        <View style={styles.grilla}>
          <View style={[styles.filas, styles.filaBorde]}>
            <Campo label="Proveedor" value={e.proveedor} />
            <Campo label="Tel. Proveedor" value={e.telefonoprovedor} last />
          </View>
          <View style={[styles.filas, styles.filaBorde]}>
            <Campo label="Transportista" value={e.transportista} />
            <Campo label="Tel. Transportista" value={e.telefonotransportista} last />
          </View>
          <View style={styles.filas}>
            <Campo label="Recibido por" value={e.recibidopor} />
            <Campo label="Actividad" value={e.tipodeactividad} last />
          </View>
        </View>

        {/* Pesaje */}
        <Text style={styles.seccion}>Datos de pesaje (Boleta de Pesaje)</Text>
        <View style={styles.grilla}>
          <View style={[styles.filas, styles.filaBorde]}>
            <Campo label="Placa" value={e.placacamion} />
            <Campo label="Cód. Boleta" value={e.codigoboleta} />
            <Campo label="Producto" value={e.producto} last />
          </View>
          <View style={styles.filas}>
            <Campo label="Peso bruto" value={kg(e.pesobruto)} />
            <Campo label="Peso tara" value={kg(e.pesotara)} />
            <Campo label="Peso neto" value={kg(e.pesoneto)} last />
          </View>
        </View>

        {/* Detalle */}
        <Text style={styles.seccion}>Detalle de productos</Text>
        <View style={styles.thRow}>
          <Text style={[styles.th, styles.cNum]}>#</Text>
          <Text style={[styles.th, styles.cProd]}>Producto</Text>
          <Text style={[styles.th, styles.cCant]}>Cantidad</Text>
          <Text style={[styles.th, styles.cUnid]}>Unidad</Text>
          <Text style={[styles.th, styles.cBolsa]}>Kg/Bolsa</Text>
          <Text style={[styles.th, styles.cTotal]}>Kg Totales</Text>
        </View>
        <View style={styles.tdRow}>
          <Text style={[styles.td, styles.cNum]}>1</Text>
          <Text style={[styles.td, styles.cProd]}>{e.producto}</Text>
          <Text style={[styles.tdAzul, styles.cCant]}>{kg(e.pesoneto)}</Text>
          <Text style={[styles.td, styles.cUnid]}>Kg</Text>
          <Text style={[styles.td, styles.cBolsa]}>—</Text>
          <Text style={[styles.tdAzul, styles.cTotal]}>{netoTexto}</Text>
        </View>

        {/* Total */}
        <View style={styles.total}>
          <Text style={[styles.totalText, { width: "50%" }]}>TOTAL Kg: {netoTexto}</Text>
          <Text style={styles.totalText}>Granos: {e.producto}</Text>
        </View>

        {/* Firmas */}
        <View style={styles.firmas} fixed>
          <View style={styles.firma}>
            <Text style={styles.firmaText}>Firma chofer / transportista</Text>
          </View>
          <View style={styles.firma}>
            <Text style={styles.firmaText}>Despachador Comercial Nievez</Text>
          </View>
          <View style={styles.firma}>
            <Text style={styles.firmaText}>Recibido conforme cliente</Text>
          </View>
        </View>

        {/* Pie */}
        <View style={styles.pie} fixed>
          <Text style={styles.pieText}>
            N° {numero} • Emitido: {emitido}
          </Text>
          <Text
            style={styles.pieText}
            render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`}
          />
        </View>
      </Page>
    </Document>
  );
}