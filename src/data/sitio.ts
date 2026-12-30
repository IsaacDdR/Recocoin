// Todo el contenido editable del sitio vive aquí.

export const WHATSAPP = '524271302645';
export const wa = (texto: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
export const WA_GENERAL = wa('Hola, quiero más información sobre Recocoin.');

export interface Equipo {
  /** Nombre del archivo en src/assets/equipos, sin extensión */
  foto: string;
  nombre: string;
  /** grande = 2x2, ancho = 2x1, sin valor = 1x1. Cada área suma 12 espacios. */
  talla?: 'grande' | 'ancho';
}

export interface Area {
  id: string;
  nombre: string;
  linea: string;
  categorias: string[];
  equipos: Equipo[];
}

export const areas: Area[] = [
  {
    id: 'refrigeracion',
    nombre: 'Refrigeración comercial',
    linea: 'Infraestructura para tu negocio.',
    categorias: ['Enfriadores', 'Congeladores', 'Vitrinas', 'Cámaras frías'],
    equipos: [
      { foto: 'vitrina-curva', nombre: 'Vitrina de cristal curvo', talla: 'grande' },
      { foto: 'exhibidor', nombre: 'Exhibidor de varias puertas', talla: 'ancho' },
      { foto: 'enfriador-metalfrio', nombre: 'Enfriador vertical' },
      { foto: 'enfriador-blanco', nombre: 'Enfriador vertical angosto' },
      { foto: 'enfriador-negro', nombre: 'Enfriador de marco negro' },
      { foto: 'congelador-horizontal', nombre: 'Congelador horizontal' },
      { foto: 'congelador-curvo', nombre: 'Congelador de tapa curva' },
      { foto: 'congelador-compacto', nombre: 'Congelador compacto' },
    ],
  },
  {
    id: 'cocinas',
    nombre: 'Cocinas industriales',
    linea: 'Lo mejor para la alta producción.',
    categorias: ['Cocción', 'Lavavajillas', 'Utensilios y vajillas', 'Cuchillería'],
    equipos: [
      { foto: 'estufon', nombre: 'Estufón de dos quemadores', talla: 'grande' },
      { foto: 'mesa-refrigerada', nombre: 'Mesa refrigerada de preparación', talla: 'ancho' },
      { foto: 'freidora', nombre: 'Freidora' },
      { foto: 'horno-conveccion', nombre: 'Horno de convección' },
      { foto: 'estufa', nombre: 'Estufa con plancha y horno' },
      { foto: 'plancha', nombre: 'Plancha' },
      { foto: 'comal', nombre: 'Plancha circular' },
      { foto: 'horno-mostrador', nombre: 'Horno de mostrador' },
    ],
  },
  {
    id: 'basculas',
    nombre: 'Básculas y maquinaria',
    linea: 'Maquinaria para todo tipo de negocio.',
    categorias: ['Básculas', 'Molinos', 'Rebanadoras', 'Procesadoras'],
    equipos: [
      { foto: 'batidora', nombre: 'Batidora industrial', talla: 'grande' },
      { foto: 'bascula-comercial', nombre: 'Báscula comercial', talla: 'ancho' },
      { foto: 'rebanadora', nombre: 'Rebanadora' },
      { foto: 'sierra', nombre: 'Sierra para carne' },
      { foto: 'bascula-plataforma', nombre: 'Báscula de plataforma' },
      { foto: 'maquina-helado', nombre: 'Máquina de helado' },
      { foto: 'palomera', nombre: 'Palomera con carrito' },
      { foto: 'selladora', nombre: 'Selladora de bolsas' },
    ],
  },
  {
    id: 'refacciones',
    nombre: 'Refacciones y accesorios',
    linea: 'Todo lo que necesitas para mantener tu equipo funcionando.',
    categorias: ['Gases refrigerantes', 'Compresores', 'Controles', 'Accesorios'],
    equipos: [
      { foto: 'gases', nombre: 'Gases refrigerantes', talla: 'grande' },
      { foto: 'manometros', nombre: 'Manómetros y mangueras', talla: 'ancho' },
      { foto: 'compresor', nombre: 'Compresor' },
      { foto: 'controlador', nombre: 'Control de temperatura' },
      { foto: 'filtros', nombre: 'Filtros deshidratadores' },
      { foto: 'multimetro', nombre: 'Multímetro de gancho' },
      { foto: 'soplete', nombre: 'Soplete' },
      { foto: 'lampara-led', nombre: 'Lámpara LED' },
    ],
  },
];

export const beneficios = [
  {
    titulo: 'Calidad y durabilidad',
    texto: 'Equipos diseñados para un rendimiento eficiente y una larga vida útil.',
  },
  {
    titulo: 'Asesoría personalizada',
    texto: 'Te guiamos en cada paso para que encuentres la solución adaptada a tus necesidades.',
  },
  {
    titulo: 'Garantía',
    texto: 'Nos aseguramos de que tus equipos funcionen de manera óptima, con respaldo en cada compra.',
  },
];

export const sucursales = [
  {
    nombre: 'San Miguel de la Victoria',
    calle: '3ra Manzana s/n, Carretera México - Querétaro km 101.6',
    ciudad: 'San Miguel de la Victoria, C.P. 54270, Estado de México',
    telefono: '56 1499 8888',
    correo: 'tienda.sm@recocoind.com.mx',
    horario: ['Lunes a viernes, 9:00 a 17:00', 'Sábado, 9:00 a 15:00'],
    mapa: 'https://maps.app.goo.gl/rMzcSUdbQ4ArG2W47',
  },
  {
    nombre: 'Querétaro',
    calle: 'Av. 5 de Febrero #505, local 15, Col. La Capilla',
    ciudad: 'Querétaro, Qro., C.P. 76170',
    telefono: '55 5194 2238',
    correo: 'tienda.qro@recocoind.com.mx',
    horario: ['Lunes a viernes, 9:00 a 17:00'],
    mapa: 'https://maps.app.goo.gl/3Dhs9JvuuaGVtnyr6',
  },
];
