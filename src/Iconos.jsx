// Iconos SVG de línea fina: nítidos en cualquier tamaño y toman el color del texto (currentColor).

function Svg({ size = 24, children, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export const IconoTaza = (p) => (
  <Svg {...p}>
    <path d="M4 10h12v4.5A5.5 5.5 0 0 1 10.5 20h-1A5.5 5.5 0 0 1 4 14.5V10Z" />
    <path d="M16 11.5h1.5a2.5 2.5 0 0 1 0 5H15.6" />
    <path d="M8 3.5c-.8 1 .8 2-.1 3M11.5 3.5c-.8 1 .8 2-.1 3" />
  </Svg>
)

export const IconoVasoFrio = (p) => (
  <Svg {...p}>
    <path d="M6 7h12l-1.4 12.3a1.8 1.8 0 0 1-1.8 1.6H9.2a1.8 1.8 0 0 1-1.8-1.6L6 7Z" />
    <path d="M13.5 7 15 2.5" />
    <rect x="9" y="10" width="3" height="3" rx=".6" />
    <rect x="12.4" y="13.4" width="2.6" height="2.6" rx=".6" />
  </Svg>
)

export const IconoPostre = (p) => (
  <Svg {...p}>
    <path d="M4 20h16" />
    <path d="M5 20v-7.5h14V20" />
    <path d="M5 15.5c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0" />
    <path d="M12 12.5V9.5" />
    <path d="M12 9.5c-.9 0-1.4-.7-1.4-1.5S12 5.5 12 5.5s1.4 1.7 1.4 2.5-.5 1.5-1.4 1.5Z" />
  </Svg>
)

export const IconoHoja = (p) => (
  <Svg {...p}>
    <path d="M5 19c0-8 5-13 14-14-.5 9-5.5 14-13 14H5Z" />
    <path d="M5 19c3-4 6-7 10-9" />
  </Svg>
)

export const IconoLlama = (p) => (
  <Svg {...p}>
    <path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.9 3.4-6 4.2-10.3 2.9 1.8 4.4 4.4 4.6 6.9.8-.5 1.4-1.5 1.6-2.6 1.6 1.6 2.6 3.7 2.6 6 0 3.6-2.6 6.2-6.5 6.2Z" />
    <path d="M12 21c-1.6 0-2.7-1.1-2.7-2.6 0-1.7 1.4-2.5 2.2-4.2 1.9 1.1 3.2 2.5 3.2 4.2 0 1.5-1.1 2.6-2.7 2.6Z" />
  </Svg>
)

export const IconoLaptop = (p) => (
  <Svg {...p}>
    <rect x="4.5" y="5" width="15" height="10" rx="1.5" />
    <path d="M2.5 19h19" />
    <path d="M10 8.5c1.3-1 2.7-1 4 0M11 10.5c.6-.4 1.4-.4 2 0" />
  </Svg>
)

export const IconoUbicacion = (p) => (
  <Svg {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </Svg>
)

export const IconoReloj = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Svg>
)

export const IconoCheckCirculo = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.3 2.8 2.8L16.2 9.5" />
  </Svg>
)

export const IconoEstrella = (p) => (
  <Svg fill="currentColor" stroke="none" {...p}>
    <path d="m12 3.2 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.5l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8L12 3.2Z" />
  </Svg>
)

export const IconoCita = (p) => (
  <Svg fill="currentColor" stroke="none" {...p}>
    <path d="M9.5 6C6.5 7 5 9.4 5 12.6V18h5.2v-5.3H7.6c0-2 .9-3.4 2.6-4.2L9.5 6Zm8 0c-3 1-4.5 3.4-4.5 6.6V18h5.2v-5.3h-2.6c0-2 .9-3.4 2.6-4.2L17.5 6Z" />
  </Svg>
)

export const IconoFlechaDer = (p) => (
  <Svg {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
)

export const IconoUsuarios = (p) => (
  <Svg {...p}>
    <circle cx="9" cy="8.5" r="3" />
    <path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" />
    <path d="M15.5 5.8a3 3 0 0 1 0 5.4M17.5 14.6c1.6.6 2.7 2.1 3 4.4" />
  </Svg>
)
