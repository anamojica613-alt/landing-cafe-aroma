// Datos del sitio: separarlos de los componentes hace fácil cambiar el contenido.

export const categorias = ['Todos', 'Cafés', 'Fríos', 'Postres']

export const menu = [
  { id: 1, nombre: 'Espresso de origen', desc: 'Café del Huila, notas a panela y cacao.', precio: 6500, cat: 'Cafés' },
  { id: 2, nombre: 'Cappuccino', desc: 'Espresso doble con leche texturizada.', precio: 9000, cat: 'Cafés' },
  { id: 3, nombre: 'Café filtrado V60', desc: 'Método manual, perfil limpio y floral.', precio: 10500, cat: 'Cafés' },
  { id: 4, nombre: 'Cold brew', desc: 'Extracción en frío por 18 horas.', precio: 11000, cat: 'Fríos' },
  { id: 5, nombre: 'Frappé de arequipe', desc: 'Café, hielo y arequipe artesanal.', precio: 13500, cat: 'Fríos' },
  { id: 6, nombre: 'Limonada de café', desc: 'Cítrica, refrescante y diferente.', precio: 10000, cat: 'Fríos' },
  { id: 7, nombre: 'Torta de chocolate', desc: 'Chocolate 70% de Santander.', precio: 12000, cat: 'Postres' },
  { id: 8, nombre: 'Pandebono y almojábana', desc: 'Recién horneados cada mañana.', precio: 7000, cat: 'Postres' },
  { id: 9, nombre: 'Cheesecake de maracuyá', desc: 'Base de galleta y salsa natural.', precio: 13000, cat: 'Postres' },
]

export const beneficios = [
  { icono: 'hoja', titulo: 'Origen directo', texto: 'Compramos a familias caficultoras del Huila y Nariño a precio justo.' },
  { icono: 'llama', titulo: 'Tostión propia', texto: 'Tostamos cada semana en pequeños lotes para máxima frescura.' },
  { icono: 'laptop', titulo: 'Espacio para trabajar', texto: 'Wi-Fi rápido, enchufes en cada mesa y ambiente tranquilo.' },
]

export const testimonios = [
  { nombre: 'Laura M.', texto: 'El mejor cold brew de la ciudad. Voy a trabajar aquí casi todos los días.', estrellas: 5 },
  { nombre: 'Andrés P.', texto: 'Atención increíble y el pandebono siempre calientico. Muy recomendado.', estrellas: 5 },
  { nombre: 'Camila R.', texto: 'Reservé para un cumpleaños desde la página y todo salió perfecto.', estrellas: 5 },
]

export const formatoPesos = (valor) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(valor)
