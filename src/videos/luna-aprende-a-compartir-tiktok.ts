import type { VideoSpec } from "../engine/types";

// Luna y sus Cuentos · valor: compartir · TikTok / Reels · estilo ágil · diálogo.
export const lunaAprendeACompartirTiktok: VideoSpec = {
  id: "luna-aprende-a-compartir-tiktok",
  canal: "tiktok",
  ambiente: "arena",
  serie: "COMPARTIR · CUENTOS CON VALORES",
  resaltar: ["compartir", "compartimos", "amigos", "felices", "zanahorias"],
  escenas: [
    {
      tipo: "duo",
      titulo: "Luna y las *zanahorias*",
      prop: { tipo: "icono", texto: "ZANAHORIAS", sub: "una cesta llena" },
      dialogo: [
        { quien: "principal", texto: "¡Mira cuántas zanahorias! Todas son para mí.", gesto: "explicar", cara: "feliz" },
        { quien: "secundario", texto: "Luna, tengo hambre. ¿Me das una?", gesto: "encoger", cara: "triste" },
      ],
    },
    {
      tipo: "duo",
      titulo: "Luna dice *no*",
      dialogo: [
        { quien: "principal", texto: "No, son mías.", gesto: "negar" },
        { quien: "narrador", texto: "Pelusa se puso muy triste." },
        { quien: "secundario", texto: "Está bien… buscaré en otro lado.", gesto: "encoger", cara: "triste" },
      ],
    },
    {
      tipo: "pregunta",
      titulo: "¿Qué *haría*s tú?",
      pregunta: "¿Qué debería hacer Luna?",
      de: "publico",
      dialogo: [
        { quien: "principal", texto: "Mmm… mi pancita se siente rara.", gesto: "pensar", cara: "pensando" },
        { quien: "narrador", texto: "Amiguitos, ¿qué debería hacer Luna?" },
      ],
    },
    {
      tipo: "duo",
      titulo: "¡A *compartir*!",
      extra: "bruno",
      prop: { tipo: "icono", texto: "JUNTOS", sub: "compartir" },
      dialogo: [
        { quien: "principal", texto: "¡Pelusa, espera! Ven, hay para todos.", gesto: "saludo", cara: "feliz" },
        { quien: "secundario", texto: "¡Gracias, Luna! ¡Qué ricas!", gesto: "saltar", cara: "feliz" },
        { quien: "extra", extra: "bruno", texto: "¡Yo traje nueces para compartir!", gesto: "celebrar", cara: "feliz" },
      ],
    },
    {
      tipo: "resumen",
      titulo: "Compartir nos hace *felices*",
      puntos: ["Compartimos con amigos", "Todos tenemos más", "Todos somos felices"],
      dialogo: [{ quien: "narrador", texto: "Cuando compartimos, todos tenemos más y somos felices." }],
    },
    {
      tipo: "cta",
      titulo: "¿Con *quién*?",
      pregunta: "¿Con quién compartes hoy?",
      dialogo: [
        { quien: "principal", texto: "¿Con quién vas a compartir hoy?", gesto: "senalar" },
        { quien: "principal", texto: "Sígueme como Luna y sus Cuentos. ¡Chao, chao!", gesto: "saludo", cara: "feliz" },
      ],
    },
  ],
};
