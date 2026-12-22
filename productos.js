// Todo lo que cambia de una tienda a otra vive aquí.
const TIENDA = {
  nombre: 'MJ Perfumes',
  whatsapp: '573112475558',   // indicativo + número, sin signos
  whatsappTexto: '+57 311 247 55 58',
  envio: 17000,               // pesos colombianos
  envioGratisDesde: 350000,   // gratis solo si los productos SUPERAN este valor
  pago: 'transferencia bancaria',
};

// precios: { 'tamaño': valor en pesos }. Con null la tienda muestra "Precio por confirmar".
// Ejemplo con precio: precios: { '100 ml': 210000 }
// titulo y luz: el texto y la luz de la portada. seda: colores de la seda (sombra, medio, brillo), solo en un perfume sin cine.
// cine: la portada es una escena con video (video/ID.*.mp4) y el frasco ya viene en la imagen. alto: cuánto ocupa el frasco; movil y zoom: tamaño del frasco en celular y acercamiento en computador; corte: qué parte del ancho trae la versión para celular. luz2 y fondo: segundo destello y color oscuro de los bordes.
// hall / slab / port: dónde se apoya el frasco (fracción del ancho y alto de cada imagen). h y k: tamaño del frasco.
const PERFUMES = [
  { id: 'rome', g: 'H', fam: 'M', cat: ['calor', 'oficina', 'noche'], top: 40, foto: true, nombre: 'Rome Extradose', marca: 'Mast', ar: 'روما', familia: 'Fresco amaderado', color: '#8c2f4e',
    texto: 'Bergamota y limón al abrir, hoja de higuera y manzana verde en el centro, y un fondo de sándalo y guayaco.',
    ideal: 'Hombre, oficina y salidas',
    notas: [['Salida', 'Bergamota'], ['Corazón', 'Hoja de higuera'], ['Fondo', 'Sándalo']],
    precios: { '80 ml': 320000 },
    ratio: .3463, hall: { x: .197, y: .779, h: .35 }, arco: .2137, slab: { x: .326, y: .705, h: .57 }, fx: 'petalo',
    titulo: ['Sombra', 'de <em>higuera</em>'], luz: '#ff6a9a', port: { x: .7008, y: .7445 }, cine: { alto: .567, movil: .505, zoom: 1.1, corte: [.44, .96], luz2: '#1fbf80', fondo: '#090302' } },
  { id: 'khamrah', g: 'U', fam: 'D', cat: ['frio', 'noche', 'dulce'], top: 1, foto: true, nombre: 'Khamrah', marca: 'Lattafa', ar: 'خمرة', familia: 'Dulce especiado', color: '#a8481a',
    texto: 'Canela y nuez moscada sobre dátil y praliné, con vainilla y haba tonka al final. Dulce, cálido y envolvente.',
    ideal: 'Hombre y mujer, noches y clima fresco',
    notas: [['Salida', 'Canela'], ['Corazón', 'Dátil'], ['Fondo', 'Vainilla']],
    precios: { '100 ml': 253000 },
    ratio: .764, hall: { x: .5, y: .779, h: .235 }, arco: .5006, slab: { x: .281, y: .66, h: .42 }, fx: 'arena',
    titulo: ['Oriente', 'en tu <em>piel</em>'], luz: '#ffb35c', port: { x: .7008, y: .7493 }, cine: { alto: .505, movil: .445, zoom: 1.1, corte: [.44, .96], luz2: '#ff5a1a', fondo: '#0a0502' } },
  { id: 'hawas', g: 'H', fam: 'F', cat: ['calor', 'gym', 'fresco', 'oficina'], top: 7, foto: true, nombre: 'Hawas Ice', marca: 'Rasasi', ar: 'هوس', familia: 'Fresco frutal', color: '#0d4a6c',
    texto: 'Manzana helada, bergamota y anís estrellado, con azahar y ciruela en el centro y un fondo de musgo, ámbar y madera.',
    ideal: 'Hombre, día y clima cálido',
    notas: [['Salida', 'Manzana helada'], ['Corazón', 'Azahar'], ['Fondo', 'Musgo y madera']],
    precios: { '100 ml': 283000 },
    ratio: .5618, hall: { x: .803, y: .779, h: .3 }, arco: .784, slab: { x: .275, y: .735, h: .53 }, fx: 'luz',
    titulo: ['Noche fría', 'de <em>oasis</em>'], luz: '#a9dcf2', port: { x: .7008, y: .7458 }, cine: { alto: .5653, movil: .468, zoom: 1.1, corte: [.44, .96], luz2: '#5a6cff', fondo: '#02060c' } },
];

// Recomendador: aroma, para quién y presupuesto (pesos). Busca en todo el catálogo y sugiere tres.
const PREGUNTAS = [
  ['¿Para quién es?', [['Hombre', 'H'], ['Mujer', 'M'], ['Cualquiera', '']]],
  ['¿Qué aroma prefiere?', [['Fresco', 'F'], ['Dulce', 'D'], ['Maderas', 'M'], ['Flores', 'L']]],
  ['¿Cuánto quieres invertir?', [['Hasta $200.000', 200000], ['Hasta $300.000', 300000], ['Sin límite', 1e9]]],
];

// Categorías de la tienda: clave, nombre, frase, color de fondo y los dos perfumes de la portada (id).
const CATEGORIAS = [
  ['frio', 'Clima frío', 'Especias, vainilla y maderas que abrigan', '#6b2a12', ['khamrah', 'lattafa-badee-al-oud-oud-for-glory']],
  ['calor', 'Clima cálido', 'Ligeros y frutales, para el calor', '#e98a2b', ['lattafa-yara-tous', 'armaf-club-de-nuit-sillage']],
  ['gym', 'Para el gimnasio', 'Limpios y suaves, sin saturar', '#1f6f78', ['hawas', 'afnan-9-am-dive']],
  ['fresco', 'Frescos', 'Cítricos, menta y notas marinas', '#2c6e4f', ['armaf-odyssey-limoni', 'armaf-odyssey-aqua']],
  ['oficina', 'Oficina y diario', 'Elegantes, para usar todos los días', '#3b4a6b', ['armaf-club-de-nuit-iconic', 'lattafa-fakhar-black']],
  ['noche', 'Noche y citas', 'Intensos, para que te recuerden', '#4a1838', ['afnan-9-pm', 'lattafa-asad-elixir']],
  ['dulce', 'Dulces', 'Caramelo, chocolate y vainilla', '#b0476a', ['lattafa-yara', 'lattafa-eclaire']],
];
