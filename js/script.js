//==========Nombre:       ==========//
//==========Asignatura:       ==========//

// Este archivo contiene el código de JavaScript del
// proyecto FABSRECORDS, que es un desarrollo web
// para una venta de discos y vinilos.

// Primero vamos a darle movimiento al carrusel

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform =  `translateX(-${currentSlide * 100}%)  `;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

// Clasificador de productos //
const catálogo = [

    {
      id: 12,
      nombre: "DIARQUÍA",
      categoria: "Próximamente",
      etiqueta: "Sayuri & Sopholov",
      image:"img/prodalt1.png",
      descripcion: "Vinilo DIARQUÍA, disco con diseño tricolor.",
      precio: 700
    }, 

    {
      id: 13,
      nombre: "La Obsesión",
      categoria: "Próximamente",
      etiqueta: "La Obsesión Factory",
      image:"img/prodalt2.png",
      descripcion: "Vinilo La Obsesión, disco con diseño bicolor.",
      precio: 600
    }, 

    {
      id: 14,
      nombre: "I Music Listen",
      categoria: "Próximamente",
      etiqueta: "IzaTKM",
      image:"img/prodalt3.png",
      descripcion: "Vinilo I Music Listen, disco color lila.",
      precio: 650
    }, 

    {
      id: 15,
      nombre: "El del Momento",
      categoria: "Próximamente",
      etiqueta: "Jose Alatorre",
      image:"img/prodalt4.png",
      descripcion: "Vinilo El del Momento, disco con diseño tricolor.",
      precio: 700
    },  

    {
      id: 16,
      nombre: "Pekoritas",
      categoria: "Próximamente",
      etiqueta: "Denna & Porri",
      image:"img/prodalt5.png",
      descripcion: "Vinilo Pekoritas, disco con diseño bicolor.",
      precio: 600
    },

    {
      id: 17,
      nombre: "SWAG",
      categoria: "Próximamente",
      etiqueta: "Doony Graff",
      image:"img/prodalt6.png",
      descripcion: "Vinilo SWAG con portada alternativa,disco con diseño bicolor.",
      precio: 900
    },

    {
      id: 1,
      nombre: "1989 T.V's",
      categoria: "Globales",
      image:"img/prodglob1.png",
      etiqueta: "Taylor Swift",
      descripcion: "Vinilo 1989 Taylor's version, disco azul.",
      precio: 650
    },
    {
      id: 2,
      nombre: "DTMF",
      categoria: "Globales",
      image:"img/prodglob2.png",
      etiqueta: "Bad Bunny",
      descripcion: "Vinilo Debí Tirar Más Fotos, disco rojo.",
      precio: 800
    },
    {
      id: 3,
      nombre: "Short N' Sweet",
      categoria: "Globales",
      etiqueta: "Sabrina Carpenter",
      image:"img/prodglob3.png",
      descripcion: "Vinilo Short N' Sweet, disco azul",
      precio: 600
    },
    {
      id: 4,
      nombre: "Kiss all the disco",
      categoria: "Globales",
      etiqueta: "Harry Styles",
      image:"img/prodglob4.png",
      descripcion: "Vinilo KATD, disco azul.",
      precio: 700
    },
    {
      id: 5,
      nombre: "GUTS",
      categoria: "Globales",
      etiqueta: "Olivia Rodrigo",
      image:"img/prodglob5.png",
      descripcion: "Vinilo GUTS, disco morado obscuro",
      precio: 700
    },
    {
      id: 6,
      nombre: "FlowerBoy",
      categoria: "Globales",
      etiqueta: "Tyler the creator",
      image:"img/prodglob6.png",
      descripcion: "Vinilo FlowerBoy, dos discos amarillos.",
      precio: 850
    },


    {
      id: 7,
      nombre: "Luis Miguel 20 años",
      categoria: "Mexicanos",
      etiqueta: "Luis Miguel",
      image:"img/prodmex1.png",
      descripcion: "Vinilo Luis Miguel 20 años, disco clásico.",
      precio: 700
    },

    {
      id: 8,
      nombre: "CHILDSTAR",
      categoria: "Mexicanos",
      etiqueta: "Danna Paola",
      image:"img/prodmex2.png",
      descripcion: "Vinilo CHILDSTAR, disco clásico.",
      precio: 750
    },

    {
      id: 9,
      nombre: "Recuerdos II",
      categoria: "Mexicanos",
      etiqueta: "Juan Gabriel",
      image:"img/prodmex3.png",
      descripcion: "Vinilo Recuerdos II, disco rojo.",
      precio: 750
    },   

    {
      id: 10,
      nombre: "Trozos de mi alma",
      categoria: "Mexicanos",
      etiqueta: "Marco Antonio Solís",
      image:"img/prodmex4.png",
      descripcion: "Vinilo Trozos de mi alma, disco clásico.",
      precio: 600
    },  
    
    {
      id: 11,
      nombre: "Caifanes",
      categoria: "Mexicanos",
      etiqueta: "Caifanes",
      image:"img/prodmex5.png",
      descripcion: "Vinilo Caifanes, disco con diseño.",
      precio: 800
    },  

    {
      id: 12,
      nombre: "Amores Perros",
      categoria: "Mexicanos",
      etiqueta: "Amores Perros",
      image:"img/prodmex6.png",
      descripcion: "Vinilo Amores Perros, tres discos con diseño.",
      precio: 1000
    },  



  ];

// filtro para los productos

const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
try {
  const carritoGuardado = JSON.parse(
    localStorage.getItem("fabsrecords-carrito") || "[]"
  );
  if (Array.isArray(carritoGuardado)) {
    carrito = carritoGuardado;
  }
} catch (error) {
  carrito = [];
}
let categoriaActual = "Todos";


function guardarCarrito() {
  localStorage.setItem("fabsrecords-carrito", JSON.stringify(carrito));
}


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "Todos"
      ? catálogo
      : catálogo.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/producto01.png";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = catálogo.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/producto01.png",
      cantidad: 1
    });
  }


  guardarCarrito();
  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  guardarCarrito();
  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  guardarCarrito();
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;
  guardarCarrito();


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    guardarCarrito();
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    const compra = {
      id: Date.now(),
      fecha: new Date().toISOString(),
      productos: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        cantidad: item.cantidad,
        precio: item.precio
      })),
      total: carrito.reduce(
        (acc, item) => acc + item.precio * item.cantidad,
        0
      )
    };

    const comprasRegistradas = JSON.parse(
      localStorage.getItem("fabsrecords-compras") || "[]"
    );
    comprasRegistradas.push(compra);
    localStorage.setItem(
      "fabsrecords-compras",
      JSON.stringify(comprasRegistradas)
    );

    alert(`¡Gracias por tu compra en FABSRECORDS! Total registrado: ${cartTotal.textContent}`);
    carrito = [];
    guardarCarrito();
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);