/* CONTENIDO DE LA DEMO — edita solo este archivo. */
window.DEMO = {
  marca: {
    nombre: "Dulce Miga", eslogan: "Panadería artesanal", whatsapp: "51999222333", email: "hola@dulcemiga.com",
    ctaNav: { texto: "Haz tu pedido", destino: "contacto" },
    redes: { instagram: "https://instagram.com/", facebook: "https://facebook.com/", tiktok: "https://tiktok.com/" },
    colores: { primario: "#e0904c", secundario: "#f2b96b", acento: "#ffcf87", fondo: "#191009", superficie: "#241811", texto: "#fbf1e6", textoSuave: "#d7c1ab" }
  },
  secciones: [
    { tipo: "hero", etiqueta: "🥐 Recién horneado cada día", titulo: "El sabor de lo", resaltado: "hecho a mano",
      subtitulo: "Pan artesanal, pasteles y café de especialidad en el corazón del barrio. Ingredientes reales, masa madre y mucho cariño.",
      ctaPrimario: { texto: "Pedir por WhatsApp", wa: "Hola Dulce Miga! Quiero hacer un pedido 🥐" }, ctaSecundario: { texto: "Ver la carta", destino: "productos" },
      imagen: "https://picsum.photos/seed/dulcemiga/900/1100", tarjeta: { titulo: "4.9 ★", texto: "+500 reseñas" },
      notas: ["Masa madre", "Sin conservantes", "Horneado diario"] },
    { tipo: "cards", id: "productos", menu: "Productos", etiqueta: "Nuestra especialidad", titulo: "Lo que horneamos", columnas: 3,
      items: [
        { icono: "🍞", titulo: "Panes de masa madre", texto: "Fermentación lenta de 24h para una miga perfecta y sabor único." },
        { icono: "🥐", titulo: "Bollería francesa", texto: "Croissants, pain au chocolat y más, con mantequilla de verdad." },
        { icono: "🎂", titulo: "Pasteles por encargo", texto: "Tortas personalizadas para tus cumpleaños y celebraciones." },
        { icono: "☕", titulo: "Café de especialidad", texto: "Grano seleccionado y barista dedicado para tu mejor mañana." },
        { icono: "🍪", titulo: "Galletas & dulces", texto: "Horneados pequeños perfectos para acompañar tu café." },
        { icono: "🥪", titulo: "Sándwiches frescos", texto: "Preparados al momento con nuestro pan del día." }
      ] },
    { tipo: "gallery", menu: "Galería", etiqueta: "Del horno a tu mesa", titulo: "Un vistazo a la panadería", alt: true, numerar: false,
      imagenes: ["https://picsum.photos/seed/dm1/600/660","https://picsum.photos/seed/dm2/600/660","https://picsum.photos/seed/dm3/600/660"] },
    { tipo: "split", id: "nosotros", menu: "Nosotros", etiqueta: "Nuestra historia", titulo: "Una familia, una pasión por el pan",
      texto: "Empezamos en la cocina de casa y hoy somos el punto de encuentro del barrio. Seguimos horneando con las mismas recetas de siempre.",
      imagen: "https://picsum.photos/seed/dmstory/800/640",
      puntos: ["Ingredientes 100% naturales", "Atención cálida y cercana", "Delivery en la zona"] },
    { tipo: "testimonios", etiqueta: "Nos quieren", titulo: "Lo que dicen nuestros clientes",
      items: [
        { nombre: "Rosa M.", rol: "Vecina", texto: "El mejor pan de la zona, sin discusión. El olor te atrapa desde la esquina.", avatar: "https://i.pravatar.cc/120?img=25" },
        { nombre: "Carlos T.", rol: "Cliente frecuente", texto: "Los croissants son adictivos y el café buenísimo. Mi parada obligada.", avatar: "https://i.pravatar.cc/120?img=15" },
        { nombre: "Ana L.", rol: "Mamá", texto: "Pedí la torta de cumpleaños de mi hija y quedó preciosa y deliciosa.", avatar: "https://i.pravatar.cc/120?img=32" }
      ] },
    { tipo: "form", id: "contacto", menu: "Contacto", etiqueta: "Visítanos", titulo: "Pasa por la panadería", alt: true,
      infoTitulo: "Estamos cerca de ti", infoTexto: "Escríbenos para pedidos, tortas por encargo o simplemente para saludar.",
      direccion: "Av. Los Panaderos 123, Miraflores, Lima", mapa: "Miraflores, Lima, Peru", boton: "Enviar pedido" },
    { tipo: "cta", titulo: "¿Se te antojó algo rico?", texto: "Haz tu pedido por WhatsApp y recógelo fresquecito o te lo llevamos.", boton: "Pedir ahora", wa: "Hola Dulce Miga! Quiero hacer un pedido 🥐" }
  ]
};
