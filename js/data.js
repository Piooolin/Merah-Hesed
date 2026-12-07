// Datos de la tienda. Para cambiar precios, productos o el número de WhatsApp, edita solo este archivo.

const TIENDA = {
  // Número de WhatsApp que recibe los pedidos (código de país + número, sin espacios ni "+").
  whatsapp: '51916474552',
  whatsappVisible: '916 474 552',
};

// Categorías: clave → nombre visible.
const CATEGORIAS = {
  polos: 'Polos',
  poleras: 'Poleras',
  oversize: 'Oversize',
  parejas: 'Parejas',
  personalizados: 'Personalizados',
};

const TALLAS = ['S', 'M', 'L', 'XL'];

// precio: número en soles (ej. 45) o null para mostrar "Consultar precio".
// colores: lista [nombre, color en hex]; vacía si el diseño viene en un solo color.
// encaje: 'contain' para fotos horizontales que no deben recortarse.
const PRODUCTOS = [
  { id: 'el-vive', nombre: 'Él Vive', tipo: 'Polo', cat: 'polos', precio: null, destacado: true,
    fotos: ['el-vive.jpg', 'el-vive-colores.jpg'],
    descripcion: 'Polo con estampado de león y la frase «Él vive». Disponible en cinco colores.',
    colores: [['Negro', '#1C1C1A'], ['Blanco', '#FFFFFF'], ['Marrón', '#6B4A35'], ['Verde', '#1F5C45'], ['Azul marino', '#1E2A44']] },
  { id: 'jesus-salva', nombre: 'Jesús Salva', tipo: 'Polera', cat: 'poleras', precio: null, destacado: true, fotos: ['jesus-salva.jpg'] },
  { id: 'hesed', nombre: 'Hesed', tipo: 'Polo', cat: 'polos', precio: null, destacado: true, fotos: ['hesed.jpg'] },
  { id: 'oversize-jesus-is-king', nombre: 'Jesus Is King', tipo: 'Oversize', cat: 'oversize', precio: null, fotos: ['oversize-jesus-is-king.jpg'] },
  { id: 'somos-uno', nombre: 'Somos Uno', tipo: 'Parejas', cat: 'parejas', precio: null, fotos: ['somos-uno.jpg'], encaje: 'contain' },
  { id: 'salmo-91', nombre: 'Salmo 91', tipo: 'Polo', cat: 'polos', precio: null, destacado: true, fotos: ['salmo-91.jpg'] },
  { id: 'confia-en-el-senor', nombre: 'Confía en el Señor', tipo: 'Polera', cat: 'poleras', precio: null, destacado: true, fotos: ['confia-en-el-senor.jpg'] },
  { id: 'good-news', nombre: 'Good News', tipo: 'Polo', cat: 'polos', precio: null, destacado: true, fotos: ['good-news.jpg'] },
  { id: 'he-left-the-99', nombre: 'He Left the 99', tipo: 'Polo', cat: 'polos', precio: null, destacado: true, fotos: ['he-left-the-99.jpg'] },
  { id: 'jesus-is-king', nombre: 'Jesus Is King', tipo: 'Polo', cat: 'polos', precio: null, destacado: true, fotos: ['jesus-is-king.jpg'] },
  { id: 'hoops-club', nombre: 'Hoops Club', tipo: 'Personalizado', cat: 'personalizados', precio: null, fotos: ['hoops-club.jpg'] },
  { id: 'hope', nombre: 'Hope', tipo: 'Polo', cat: 'polos', precio: null, fotos: ['hope.jpg'] },
  { id: 'jesucristo', nombre: 'Jesucristo', tipo: 'Polera', cat: 'poleras', precio: null, fotos: ['jesucristo.jpg'] },
  { id: 'child-of-god', nombre: 'Child of God', tipo: 'Polo', cat: 'polos', precio: null, fotos: ['child-of-god.jpg'] },
  { id: 'love-like-jesus', nombre: 'Love Like Jesus', tipo: 'Parejas', cat: 'parejas', precio: null, fotos: ['love-like-jesus.jpg'], encaje: 'contain' },
  { id: 'cree-en-el-senor', nombre: 'Cree en el Señor', tipo: 'Polo', cat: 'polos', precio: null, fotos: ['cree-en-el-senor.jpg'] },
  { id: 'hija-del-rey', nombre: 'Hija del Rey', tipo: 'Polo', cat: 'polos', precio: null, fotos: ['hija-del-rey.jpg'] },
  { id: 'amor-eterno', nombre: 'Amor eterno', tipo: 'Polera', cat: 'poleras', precio: null, fotos: ['amor-eterno.jpg'] },
  { id: '70x7', nombre: '70 x 7', tipo: 'Polo', cat: 'polos', precio: null, fotos: ['70x7.jpg'] },
  { id: 'que-no-se-apague', nombre: 'Que no se apague', tipo: 'Polo', cat: 'polos', precio: null, fotos: ['que-no-se-apague.jpg'] },
  { id: 'corazon-rojo', nombre: 'Corazón rojo', tipo: 'Parejas', cat: 'parejas', precio: null, fotos: ['corazon-rojo.jpg'], encaje: 'contain' },
  { id: 'lo-amamos', nombre: 'Lo amamos', tipo: 'Polo', cat: 'polos', precio: null, fotos: ['lo-amamos.jpg'] },
  { id: 'juan-14', nombre: 'Juan 14', tipo: 'Polo', cat: 'polos', precio: null, fotos: ['juan-14.jpg'] },
  { id: 'gracia', nombre: 'Gracia', tipo: 'Polo', cat: 'polos', precio: null, fotos: ['gracia.jpg'] },
];
