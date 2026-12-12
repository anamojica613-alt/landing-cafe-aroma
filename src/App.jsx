import { useState } from 'react'
import { categorias, menu, beneficios, testimonios, formatoPesos } from './data.js'
import {
  IconoCheckCirculo, IconoCita, IconoEstrella, IconoFlechaDer, IconoHoja, IconoLaptop,
  IconoLlama, IconoPostre, IconoReloj, IconoTaza, IconoUbicacion, IconoUsuarios, IconoVasoFrio,
} from './Iconos.jsx'

const iconosBeneficio = { hoja: IconoHoja, llama: IconoLlama, laptop: IconoLaptop }
const iconosCategoria = { 'Cafés': IconoTaza, 'Fríos': IconoVasoFrio, 'Postres': IconoPostre }

function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const links = [
    ['#nosotros', 'Nosotros'],
    ['#menu', 'Menú'],
    ['#opiniones', 'Opiniones'],
    ['#reservas', 'Reservas'],
  ]
  return (
    <header className="navbar">
      <a href="#inicio" className="logo">
        <span className="logo-icono"><IconoTaza size={22} /></span>
        Café Aroma
      </a>
      <button
        className="hamburguesa"
        aria-label="Abrir menú"
        aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}
      >
        <span /><span /><span />
      </button>
      <nav className={abierto ? 'abierto' : ''}>
        {links.map(([href, texto]) => (
          <a key={href} href={href} onClick={() => setAbierto(false)}>{texto}</a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-texto">
        <span className="etiqueta">Café de especialidad colombiano</span>
        <h1>Cada taza cuenta <em>una historia</em> del campo</h1>
        <p>Granos seleccionados, tostados por nosotros y preparados con cariño. Ven a disfrutar, trabajar o compartir.</p>
        <div className="hero-botones">
          <a href="#reservas" className="btn btn-primario btn-icono">Reservar mesa <IconoFlechaDer size={18} /></a>
          <a href="#menu" className="btn btn-secundario">Ver menú</a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <img
          className="hero-foto"
          src="https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?auto=format&fit=crop&w=900&h=900&q=75"
          alt=""
        />
        <div className="burbuja b1">
          <span className="burbuja-icono dorado"><IconoEstrella size={16} /></span>
          <div><strong>4.9</strong><small>en Google</small></div>
        </div>
        <div className="burbuja b2">
          <span className="burbuja-icono"><IconoUsuarios size={18} /></span>
          <div><strong>+2.000</strong><small>clientes felices</small></div>
        </div>
      </div>
    </section>
  )
}

function Nosotros() {
  return (
    <section id="nosotros" className="seccion">
      <h2>¿Por qué Café Aroma?</h2>
      <p className="subtitulo">Del cultivo a tu mesa, cuidamos cada detalle.</p>
      <div className="grid-3">
        {beneficios.map((b) => {
          const Icono = iconosBeneficio[b.icono]
          return (
          <article key={b.titulo} className="tarjeta">
            <div className="icono"><Icono size={28} /></div>
            <h3>{b.titulo}</h3>
            <p>{b.texto}</p>
          </article>
          )
        })}
      </div>
    </section>
  )
}

function Menu() {
  const [filtro, setFiltro] = useState('Todos')
  const visibles = filtro === 'Todos' ? menu : menu.filter((p) => p.cat === filtro)
  return (
    <section id="menu" className="seccion seccion-oscura">
      <h2>Nuestro menú</h2>
      <p className="subtitulo">Elige una categoría</p>
      <div className="filtros" role="tablist">
        {categorias.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filtro === c}
            className={filtro === c ? 'activo' : ''}
            onClick={() => setFiltro(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid-3">
        {visibles.map((p) => {
          const Icono = iconosCategoria[p.cat]
          return (
          <article key={p.id} className="producto">
            <div className="producto-icono"><Icono size={26} /></div>
            <div className="producto-info">
              <h3>{p.nombre}</h3>
              <p>{p.desc}</p>
            </div>
            <span className="precio">{formatoPesos(p.precio)}</span>
          </article>
          )
        })}
      </div>
    </section>
  )
}

function Opiniones() {
  return (
    <section id="opiniones" className="seccion">
      <h2>Lo que dicen nuestros clientes</h2>
      <div className="grid-3">
        {testimonios.map((t) => (
          <blockquote key={t.nombre} className="tarjeta testimonio">
            <IconoCita size={34} className="comillas" />
            <div className="estrellas" aria-label={`${t.estrellas} de 5 estrellas`}>
              {Array.from({ length: t.estrellas }, (_, i) => <IconoEstrella key={i} size={17} />)}
            </div>
            <p>{t.texto}</p>
            <cite>
              <span className="avatar">{t.nombre[0]}</span>
              {t.nombre}
            </cite>
          </blockquote>
        ))}
      </div>
    </section>
  )
}

const formularioVacio = { nombre: '', telefono: '', fecha: '', personas: '2' }

function validar(datos) {
  const errores = {}
  if (datos.nombre.trim().length < 3) errores.nombre = 'Escribe tu nombre completo.'
  if (!/^3\d{9}$/.test(datos.telefono.replace(/\s/g, ''))) errores.telefono = 'Ingresa un celular colombiano de 10 dígitos (ej: 300 123 4567).'
  if (!datos.fecha) errores.fecha = 'Elige una fecha.'
  else if (new Date(datos.fecha + 'T23:59') < new Date()) errores.fecha = 'La fecha no puede ser en el pasado.'
  return errores
}

function Reservas() {
  const [datos, setDatos] = useState(formularioVacio)
  const [errores, setErrores] = useState({})
  const [confirmada, setConfirmada] = useState(null)

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

  const enviar = (e) => {
    e.preventDefault()
    const encontrados = validar(datos)
    setErrores(encontrados)
    if (Object.keys(encontrados).length === 0) {
      setConfirmada(datos)
      setDatos(formularioVacio)
    }
  }

  return (
    <section id="reservas" className="seccion reservas">
      <div className="reservas-info">
        <h2>Reserva tu mesa</h2>
        <p>Ideal para reuniones, cumpleaños o una tarde de trabajo. Te confirmamos en minutos.</p>
        <ul className="horarios">
          <li>
            <span className="horario-icono"><IconoReloj size={20} /></span>
            <div>
              <strong>Horarios</strong>
              <span>Lun – Vie · 7:00 a.m. – 8:00 p.m.</span>
              <span>Sábados · 8:00 a.m. – 9:00 p.m.</span>
              <span>Domingos · 9:00 a.m. – 6:00 p.m.</span>
            </div>
          </li>
          <li>
            <span className="horario-icono"><IconoUbicacion size={20} /></span>
            <div>
              <strong>Dirección</strong>
              <span>Calle 10 # 5-23, Centro</span>
            </div>
          </li>
        </ul>
      </div>

      {confirmada ? (
        <div className="formulario confirmacion" role="status">
          <div className="icono-exito"><IconoCheckCirculo size={42} /></div>
          <h3>¡Reserva recibida, {confirmada.nombre.split(' ')[0]}!</h3>
          <p>Mesa para {confirmada.personas} el {new Date(confirmada.fecha + 'T12:00').toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })}. Te escribiremos al {confirmada.telefono}.</p>
          <button className="btn btn-primario" onClick={() => setConfirmada(null)}>Hacer otra reserva</button>
        </div>
      ) : (
        <form className="formulario" onSubmit={enviar} noValidate>
          <label>
            Nombre
            <input name="nombre" value={datos.nombre} onChange={cambiar} placeholder="Tu nombre" />
            {errores.nombre && <span className="error">{errores.nombre}</span>}
          </label>
          <label>
            Celular
            <input name="telefono" value={datos.telefono} onChange={cambiar} placeholder="300 123 4567" inputMode="tel" />
            {errores.telefono && <span className="error">{errores.telefono}</span>}
          </label>
          <div className="fila">
            <label>
              Fecha
              <input type="date" name="fecha" value={datos.fecha} onChange={cambiar} />
              {errores.fecha && <span className="error">{errores.fecha}</span>}
            </label>
            <label>
              Personas
              <select name="personas" value={datos.personas} onChange={cambiar}>
                {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
          </div>
          <button type="submit" className="btn btn-primario">Confirmar reserva</button>
        </form>
      )}
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-marca"><IconoTaza size={18} /> Café Aroma · Café de especialidad colombiano</p>
      <p className="credito">Proyecto de portafolio desarrollado con React y Vite · Foto de <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a></p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Nosotros />
        <Menu />
        <Opiniones />
        <Reservas />
      </main>
      <Footer />
    </>
  )
}
