/* ========================= */
/* SLIDER */
/* ========================= */

const slide = document.getElementById("slide");



/* SOLO SI EXISTE EL SLIDER */

if(slide){

    const imagenes = [

        "img/portada1.jpg",
        "img/portada2.jpg",
        "img/portada3.jpg"

    ];
slide.src = imagenes[0];
    let indice = 0;



    function cambiarImagen(){

        slide.style.opacity = 0;

        setTimeout(() => {

            slide.src = imagenes[indice];

            slide.style.opacity = 1;

        }, 300);

    }



    /* SIGUIENTE */

    document.querySelector(".next").addEventListener("click", () => {

        indice++;

        if(indice >= imagenes.length){

            indice = 0;
        }

        cambiarImagen();

    });



    /* ANTERIOR */

    document.querySelector(".prev").addEventListener("click", () => {

        indice--;

        if(indice < 0){

            indice = imagenes.length - 1;
        }

        cambiarImagen();

    });



    /* AUTOMATICO */

    setInterval(() => {

        indice++;

        if(indice >= imagenes.length){

            indice = 0;
        }

        cambiarImagen();

    }, 5000);

}



/* ========================= */
/* CARRITO */
/* ========================= */

const abrirCarrito = document.getElementById("abrir-carrito");

const sidebar = document.getElementById("sidebar-carrito");

const cerrarCarrito = document.getElementById("cerrar-carrito");

const overlay = document.getElementById("overlay");



/* SOLO SI EXISTEN */

if(
    abrirCarrito &&
    sidebar &&
    cerrarCarrito &&
    overlay
){

    /* ABRIR */

    abrirCarrito.addEventListener("click", () => {

        sidebar.classList.add("active");

        overlay.classList.add("active");

    });



    /* CERRAR */

    cerrarCarrito.addEventListener("click", () => {

        sidebar.classList.remove("active");

        overlay.classList.remove("active");

    });



    /* OVERLAY */

    overlay.addEventListener("click", () => {

        sidebar.classList.remove("active");

        overlay.classList.remove("active");

    });

}
// ==========================
// BUSCADOR REAL CATALOGO
// ==========================

const buscador =
document.getElementById("buscador");

const productos =
document.querySelectorAll(".producto");

if (buscador) {

    buscador.addEventListener(
    "keyup", () => {

        const texto =
        buscador.value.toLowerCase();

        productos.forEach(
        producto => {

            const nombre =
            producto.querySelector("h4")
            .textContent
            .toLowerCase();

            if (
                nombre.includes(texto)
            ) {

                producto.style.display =
                "block";

            }

            else {

                producto.style.display =
                "none";

            }

        });

    });

}



// ==========================
// FILTRO POR CATEGORIA
// ==========================

const categorias =
document.querySelectorAll(
".sidebar-premium li"
);

if (categorias.length > 0) {

    categorias.forEach(
    categoria => {

        categoria.addEventListener(
        "click", () => {

            const valor =
            categoria.dataset.categoria;

            productos.forEach(
            producto => {

                const tipo =
                producto.dataset.categoria;

                if (

                    valor === "todos" ||

                    tipo === valor

                ) {

                    producto.style.display =
                    "block";

                }

                else {

                    producto.style.display =
                    "none";

                }

            });

        });

    });

}



// ==========================
// ANIMACION SUAVE
// ==========================

window.addEventListener(
"load", () => {

    const productosAnimados =
    document.querySelectorAll(
    ".producto"
    );

    productosAnimados.forEach(
    (producto, index) => {

        producto.style.opacity =
        "0";

        producto.style.transform =
        "translateY(40px)";

        setTimeout(() => {

            producto.style.transition =
            "0.7s ease";

            producto.style.opacity =
            "1";

            producto.style.transform =
            "translateY(0)";

        }, index * 120);

    });

});
// =========================
// CARRITO
// =========================

const abrirCarrito =
document.getElementById("abrir-carrito");

const sidebarCarrito =
document.getElementById("sidebar-carrito");

const cerrarCarrito =
document.getElementById("cerrar-carrito");

const overlay =
document.getElementById("overlay");



// =========================
// ABRIR CARRITO
// =========================

abrirCarrito.onclick = () => {

    sidebarCarrito.classList.add("activo");

    overlay.classList.add("activo");
};



// =========================
// CERRAR CARRITO
// =========================

cerrarCarrito.onclick = () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
};



overlay.onclick = () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
};



// =========================
// CONTADOR
// =========================

let contador = 0;



// CREAR NUMERITO

const numeroCarrito =
document.createElement("span");

numeroCarrito.classList.add("contador-carrito");

numeroCarrito.innerText = "0";

abrirCarrito.appendChild(numeroCarrito);



// =========================
// BOTONES AGREGAR
// =========================

const botones =
document.querySelectorAll(".btn-carrito");

const contenedorCarrito =
document.querySelector(".sidebar-carrito");



botones.forEach((boton) => {

    boton.addEventListener("click", () => {

        contador++;

        numeroCarrito.innerText = contador;



        // PRODUCTO

        const producto =
        boton.parentElement;

        const nombre =
        producto.querySelector("h4").innerText;

        const precio =
        producto.querySelector("p").innerText;

        const imagen =
        producto.querySelector("img").src;



        // CREAR ITEM

        const item =
        document.createElement("div");

        item.classList.add("item-carrito");



        item.innerHTML = `

            <img src="${imagen}">

            <div>

                <h4>${nombre}</h4>

                <p>${precio}</p>

            </div>

        `;



        contenedorCarrito.appendChild(item);
    });
});
// =========================
// CARRITO
// =========================

const abrirCarrito =
document.getElementById("abrir-carrito");

const sidebarCarrito =
document.getElementById("sidebar-carrito");

const cerrarCarrito =
document.getElementById("cerrar-carrito");

const overlay =
document.getElementById("overlay");



// ABRIR

abrirCarrito.onclick = () => {

    sidebarCarrito.classList.add("activo");

    overlay.classList.add("activo");
};



// CERRAR

cerrarCarrito.onclick = () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
};



overlay.onclick = () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
};



// =========================
// CONTADOR
// =========================

let contador = 0;



// CREAR NUMERO

const numeroCarrito =
document.createElement("span");

numeroCarrito.classList.add("contador-carrito");

numeroCarrito.innerText = "0";

abrirCarrito.appendChild(numeroCarrito);



// =========================
// AGREGAR PRODUCTOS
// =========================

const botones =
document.querySelectorAll(".btn-carrito");

const contenedor =
document.getElementById("contenedor-carrito");



botones.forEach((boton) => {

    boton.addEventListener("click", () => {

        contador++;

        numeroCarrito.innerText = contador;



        const producto =
        boton.parentElement;



        const nombre =
        producto.querySelector("h4").innerText;



        const precio =
        producto.querySelector("p").innerText;



        const imagen =
        producto.querySelector("img").src;



        // ITEM

        const item =
        document.createElement("div");

        item.classList.add("item-carrito");



        item.innerHTML = `

            <img src="${imagen}">

            <div>

                <h4>${nombre}</h4>

                <p>${precio}</p>

            </div>

        `;



        contenedor.appendChild(item);
    });
});
// =========================
// CARRITO DESLIZABLE
// PEGA TODO EN script.js
// =========================



// ELEMENTOS

const abrirCarrito =
document.getElementById("abrir-carrito");

const sidebarCarrito =
document.getElementById("sidebar-carrito");

const cerrarCarrito =
document.getElementById("cerrar-carrito");

const overlay =
document.getElementById("overlay");



// =========================
// ABRIR CARRITO
// =========================

abrirCarrito.addEventListener("click", () => {

    sidebarCarrito.classList.add("activo");

    overlay.classList.add("activo");
});



// =========================
// CERRAR CARRITO
// =========================

cerrarCarrito.addEventListener("click", () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
});



// CERRAR CON OVERLAY

overlay.addEventListener("click", () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
});



// =========================
// CONTADOR
// =========================

let contador = 0;



// CREAR NUMERITO

const numeroCarrito =
document.createElement("span");

numeroCarrito.classList.add("contador-carrito");

numeroCarrito.innerText = "0";

abrirCarrito.appendChild(numeroCarrito);



// =========================
// AGREGAR PRODUCTOS
// =========================

const botones =
document.querySelectorAll(".btn-carrito");

const contenedorCarrito =
document.getElementById("contenedor-carrito");



botones.forEach((boton) => {

    boton.addEventListener("click", () => {

        contador++;

        numeroCarrito.innerText = contador;



        // PRODUCTO

        const producto =
        boton.parentElement;



        const nombre =
        producto.querySelector("h4").innerText;



        const precio =
        producto.querySelector("p").innerText;



        const imagen =
        producto.querySelector("img").src;



        // ITEM

        const item =
        document.createElement("div");

        item.classList.add("item-carrito");



        item.innerHTML = `

            <img src="${imagen}">

            <div>

                <h4>${nombre}</h4>

                <p>${precio}</p>

            </div>

        `;



        contenedorCarrito.appendChild(item);
    });
});
// ELEMENTOS

const abrirCarrito =
document.getElementById("abrir-carrito");

const sidebarCarrito =
document.getElementById("sidebar-carrito");

const cerrarCarrito =
document.getElementById("cerrar-carrito");

const overlay =
document.getElementById("overlay");



// ABRIR

abrirCarrito.addEventListener("click", () => {

    sidebarCarrito.classList.add("activo");

    overlay.classList.add("activo");
});



// CERRAR

cerrarCarrito.addEventListener("click", () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
});



// OVERLAY

overlay.addEventListener("click", () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
});



// CONTADOR

let contador = 0;



// NUMERO

const numeroCarrito =
document.createElement("span");

numeroCarrito.classList.add("contador-carrito");

numeroCarrito.innerText = "0";

abrirCarrito.appendChild(numeroCarrito);



// BOTONES

const botones =
document.querySelectorAll(".btn-carrito");

const contenedorCarrito =
document.getElementById("contenedor-carrito");



botones.forEach((boton) => {

    boton.addEventListener("click", () => {

        contador++;

        numeroCarrito.innerText = contador;



        const producto =
        boton.parentElement;



        const nombre =
        producto.querySelector("h4").innerText;



        const precio =
        producto.querySelector("p").innerText;



        const imagen =
        producto.querySelector("img").src;



        const item =
        document.createElement("div");

        item.classList.add("item-carrito");



        item.innerHTML = `

            <img src="${imagen}">

            <div>

                <h4>${nombre}</h4>

                <p>${precio}</p>

            </div>

        `;



        contenedorCarrito.appendChild(item);
    });
});
// =========================
// VER CONTENIDO KITS
// =========================

const botonesVer =
document.querySelectorAll(".btn-ver");



botonesVer.forEach((boton) => {

    boton.addEventListener("click", () => {

        // CONTENIDO

        const contenido =
        boton.nextElementSibling;



        // ABRIR / CERRAR

        contenido.classList.toggle("activo");



        // GIRAR FLECHA

        boton.classList.toggle("activo");
    });
});
// =========================
// CARRITO DESLIZABLE
// =========================

const abrirCarrito =
document.getElementById("abrir-carrito");



const sidebarCarrito =
document.getElementById("sidebar-carrito");



const cerrarCarrito =
document.getElementById("cerrar-carrito");



const overlay =
document.getElementById("overlay");



// ABRIR

abrirCarrito.addEventListener("click", () => {

    sidebarCarrito.classList.add("activo");

    overlay.classList.add("activo");
});



// CERRAR

cerrarCarrito.addEventListener("click", () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
});



// OVERLAY

overlay.addEventListener("click", () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
});



// =========================
// DESPLEGAR KITS
// =========================

const botonesVer =
document.querySelectorAll(".btn-ver");



botonesVer.forEach((boton) => {

    boton.addEventListener("click", () => {

        const contenido =
        boton.nextElementSibling;



        contenido.classList.toggle("activo");



        boton.classList.toggle("activo");
    });
});



// =========================
// AGREGAR PRODUCTOS
// =========================

const botonesCarrito =
document.querySelectorAll(".btn-carrito");



const contenedorCarrito =
document.getElementById("contenedor-carrito");



let contador = 0;



// CREAR CONTADOR

const numeroCarrito =
document.createElement("span");

numeroCarrito.classList.add("contador-carrito");

numeroCarrito.innerText = "0";



// PONER EN ICONO

abrirCarrito.appendChild(numeroCarrito);



// BOTONES

botonesCarrito.forEach((boton) => {

    boton.addEventListener("click", () => {

        // SUBIR CONTADOR

        contador++;

        numeroCarrito.innerText = contador;



        // PRODUCTO

        const producto =
        boton.closest(".producto");



        // DATOS

        const nombre =
        producto.querySelector("h4").innerText;



        const precio =
        producto.querySelector(".precio").innerText;



        const imagen =
        producto.querySelector("img").src;



        // CREAR ITEM

        const item =
        document.createElement("div");



        item.classList.add("item-carrito");



        item.innerHTML = `

            <img src="${imagen}">

            <div>

                <h4>${nombre}</h4>

                <p>${precio}</p>

            </div>

        `;



        // AGREGAR

        contenedorCarrito.appendChild(item);
    });
});
// ======================================
// carrito.js
// ======================================



const abrirCarrito =
document.getElementById("abrir-carrito");



const sidebarCarrito =
document.getElementById("sidebar-carrito");



const cerrarCarrito =
document.getElementById("cerrar-carrito");



const overlay =
document.getElementById("overlay");



const contenedorCarrito =
document.getElementById("contenedor-carrito");



const totalPrecio =
document.getElementById("total-precio");



// ABRIR

abrirCarrito.addEventListener("click", () => {

    sidebarCarrito.classList.add("activo");

    overlay.classList.add("activo");
});



// CERRAR

cerrarCarrito.addEventListener("click", () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
});



// OVERLAY

overlay.addEventListener("click", () => {

    sidebarCarrito.classList.remove("activo");

    overlay.classList.remove("activo");
});



// STORAGE

let carrito =
JSON.parse(localStorage.getItem("carrito")) || [];



// CONTADOR

const numeroCarrito =
document.createElement("span");



numeroCarrito.classList.add("contador-carrito");



abrirCarrito.appendChild(numeroCarrito);



// ACTUALIZAR

function actualizarCarrito(){



    contenedorCarrito.innerHTML = "";



    let total = 0;



    numeroCarrito.innerText =
    carrito.length;



    carrito.forEach((producto, index) => {



        total += producto.precio;



        const item =
        document.createElement("div");



        item.classList.add("item-carrito");



        item.innerHTML = `

            <img src="${producto.imagen}">

            <div class="info-item">

                <h4>${producto.nombre}</h4>

                <p>S/. ${producto.precio}</p>

            </div>

            <button class="eliminar"
            onclick="eliminarProducto(${index})">

                <i class="fa-solid fa-trash"></i>

            </button>

        `;



        contenedorCarrito.appendChild(item);
    });



    totalPrecio.innerText =
    "S/. " + total;
}



// ELIMINAR

function eliminarProducto(index){



    carrito.splice(index, 1);



    localStorage.setItem(

        "carrito",

        JSON.stringify(carrito)
    );



    actualizarCarrito();
}



// FINALIZAR

const btnFinalizar =
document.getElementById("btn-finalizar");



btnFinalizar.addEventListener("click", () => {



    if(carrito.length === 0){

        alert("Tu carrito está vacío");

        return;
    }



    let mensaje =
    "Hola, quiero comprar:%0A%0A";



    carrito.forEach((producto) => {

        mensaje +=

        "• " +

        producto.nombre +

        " - S/. " +

        producto.precio +

        "%0A";
    });



    mensaje +=

    "%0ATotal: " +

    totalPrecio.innerText;



    window.open(

        "https://wa.me/51920136400?text=" + mensaje,

        "_blank"
    );
});



// INICIAR

actualizarCarrito();



// ======================================
// CARRITO PREMIUM GLOBAL
// PEGA TODO ESTO AL FINAL DE script.js
// ======================================



// ELEMENTOS

const abrirCarrito =
document.getElementById("abrir-carrito");



const sidebarCarrito =
document.getElementById("sidebar-carrito");



const cerrarCarrito =
document.getElementById("cerrar-carrito");



const overlay =
document.getElementById("overlay");



const contenedorCarrito =
document.getElementById("contenedor-carrito");



const totalPrecio =
document.getElementById("total-precio");



const btnFinalizar =
document.getElementById("btn-finalizar");



// VERIFICAR

if(

    abrirCarrito &&

    sidebarCarrito &&

    cerrarCarrito &&

    overlay

){



    // ABRIR

    abrirCarrito.addEventListener("click", () => {

        sidebarCarrito.classList.add("activo");

        overlay.classList.add("activo");
    });



    // CERRAR

    cerrarCarrito.addEventListener("click", () => {

        sidebarCarrito.classList.remove("activo");

        overlay.classList.remove("activo");
    });



    // OVERLAY

    overlay.addEventListener("click", () => {

        sidebarCarrito.classList.remove("activo");

        overlay.classList.remove("activo");
    });
}



// STORAGE

let carrito =
JSON.parse(localStorage.getItem("carrito")) || [];



// CONTADOR

if(abrirCarrito){



    const numeroCarrito =
    document.createElement("span");



    numeroCarrito.classList.add("contador-carrito");



    abrirCarrito.appendChild(numeroCarrito);





    // ACTUALIZAR

    function actualizarCarrito(){



        if(!contenedorCarrito) return;



        contenedorCarrito.innerHTML = "";



        let total = 0;



        numeroCarrito.innerText =
        carrito.length;



        carrito.forEach((producto, index) => {



            total += producto.precio;



            const item =
            document.createElement("div");



            item.classList.add("item-carrito");



            item.innerHTML = `

                <img src="${producto.imagen}">

                <div class="info-item">

                    <h4>${producto.nombre}</h4>

                    <p>S/. ${producto.precio}</p>

                </div>

                <button class="eliminar"
                onclick="eliminarProducto(${index})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            `;



            contenedorCarrito.appendChild(item);
        });



        if(totalPrecio){

            totalPrecio.innerText =
            "S/. " + total;
        }
    }





    // ELIMINAR

    window.eliminarProducto = function(index){



        carrito.splice(index, 1);



        localStorage.setItem(

            "carrito",

            JSON.stringify(carrito)
        );



        actualizarCarrito();
    };





    // BOTONES AGREGAR

    const botonesCarrito =
    document.querySelectorAll(".btn-carrito");



    botonesCarrito.forEach((boton) => {

        boton.addEventListener("click", () => {



            const producto =
            boton.closest(".producto");



            const nombre =
            producto.querySelector("h4").innerText;



            const precioTexto =
            producto.querySelector(".precio").innerText;



            const precio =
            parseFloat(

                precioTexto.replace("S/.","")
            );



            const imagen =
            producto.querySelector("img").src;



            carrito.push({

                nombre,

                precio,

                imagen
            });



            localStorage.setItem(

                "carrito",

                JSON.stringify(carrito)
            );



            actualizarCarrito();



            if(sidebarCarrito){

                sidebarCarrito.classList.add("activo");
            }



            if(overlay){

                overlay.classList.add("activo");
            }

        });
    });





    // FINALIZAR

    if(btnFinalizar){



        btnFinalizar.addEventListener("click", () => {



            if(carrito.length === 0){

                alert("Tu carrito está vacío");

                return;
            }



            let mensaje =
            "Hola, quiero comprar:%0A%0A";



            carrito.forEach((producto) => {

                mensaje +=

                "• " +

                producto.nombre +

                " - S/. " +

                producto.precio +

                "%0A";
            });



            mensaje +=

            "%0ATotal: " +

            totalPrecio.innerText;



            window.open(

                "https://wa.me/51920136400?text=" + mensaje,

                "_blank"
            );
        });
    }





    // INICIAR

    actualizarCarrito();
}



// ======================================
// CARRITO GLOBAL
// ======================================

const abrirCarrito =
document.getElementById("abrir-carrito");



const sidebarCarrito =
document.getElementById("sidebar-carrito");



const cerrarCarrito =
document.getElementById("cerrar-carrito");



const overlay =
document.getElementById("overlay");



const contenedorCarrito =
document.getElementById("contenedor-carrito");



const totalPrecio =
document.getElementById("total-precio");



const btnFinalizar =
document.getElementById("btn-finalizar");



// STORAGE

let carrito =
JSON.parse(localStorage.getItem("carrito")) || [];



// ABRIR

if(abrirCarrito){

    abrirCarrito.addEventListener("click", () => {

        sidebarCarrito.classList.add("activo");

        overlay.classList.add("activo");
    });
}



// CERRAR

if(cerrarCarrito){

    cerrarCarrito.addEventListener("click", () => {

        sidebarCarrito.classList.remove("activo");

        overlay.classList.remove("activo");
    });
}



// OVERLAY

if(overlay){

    overlay.addEventListener("click", () => {

        sidebarCarrito.classList.remove("activo");

        overlay.classList.remove("activo");
    });
}



// ACTUALIZAR

function actualizarCarrito(){



    if(!contenedorCarrito) return;



    contenedorCarrito.innerHTML = "";



    let total = 0;



    carrito.forEach((producto, index) => {



        total += producto.precio;



        const item =
        document.createElement("div");



        item.classList.add("item-carrito");



        item.innerHTML = `

            <img src="${producto.imagen}">

            <div class="info-item">

                <h4>${producto.nombre}</h4>

                <p>S/. ${producto.precio}</p>

            </div>

            <button class="eliminar"
            onclick="eliminarProducto(${index})">

                <i class="fa-solid fa-trash"></i>

            </button>

        `;



        contenedorCarrito.appendChild(item);
    });



    if(totalPrecio){

        totalPrecio.innerText =
        "S/. " + total;
    }
}



// ELIMINAR

function eliminarProducto(index){



    carrito.splice(index, 1);



    localStorage.setItem(

        "carrito",

        JSON.stringify(carrito)
    );



    actualizarCarrito();
}



// BOTONES AGREGAR

const botonesCarrito =
document.querySelectorAll(".btn-carrito");



botonesCarrito.forEach((boton) => {



    boton.addEventListener("click", () => {



        const producto =
        boton.closest(".producto");



        const nombre =
        producto.querySelector("h4").innerText;



        const precioTexto =
        producto.querySelector(".precio").innerText;



        const precio =
        parseFloat(

            precioTexto.replace("S/.","")
        );



        const imagen =
        producto.querySelector("img").src;



        carrito.push({

            nombre,

            precio,

            imagen
        });



        localStorage.setItem(

            "carrito",

            JSON.stringify(carrito)
        );



        actualizarCarrito();



        sidebarCarrito.classList.add("activo");

        overlay.classList.add("activo");
    });
});



// FINALIZAR

if(btnFinalizar){

    btnFinalizar.addEventListener("click", () => {



        if(carrito.length === 0){

            alert("Tu carrito está vacío");

            return;
        }



        let mensaje =
        "Hola, quiero comprar:%0A%0A";



        carrito.forEach((producto) => {

            mensaje +=

            "• " +

            producto.nombre +

            " - S/. " +

            producto.precio +

            "%0A";
        });



        mensaje +=

        "%0ATotal: " +

        totalPrecio.innerText;



        window.open(

            "https://wa.me/51920136400?text=" + mensaje,

            "_blank"
        );
    });
}



// INICIAR

actualizarCarrito();
// =========================
// FORZAR PORTADA INDEX
// =========================

window.addEventListener("load", () => {

    const slide =
    document.getElementById("slide");

    if(slide){

        slide.src =
        "img/portada1.jpg";

        slide.style.display =
        "block";
    }
});
// =========================
// SLIDER INDEX
// =========================

window.addEventListener("DOMContentLoaded", () => {

    const slide = document.getElementById("slide");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    if (!slide) return;

    const imagenes = [
        "img/portada1.jpg",
        "img/portada2.jpg",
        "img/portada3.jpg"
    ];

    let indice = 0;

    // FORZAR PRIMERA IMAGEN
    slide.src = imagenes[0];

    function cambiarImagen() {
        slide.style.opacity = 0;

        setTimeout(() => {
            slide.src = imagenes[indice];
            slide.style.opacity = 1;
        }, 300);
    }

    if (next) {
        next.addEventListener("click", () => {
            indice++;
            if (indice >= imagenes.length) {
                indice = 0;
            }
            cambiarImagen();
        });
    }

    if (prev) {
        prev.addEventListener("click", () => {
            indice--;
            if (indice < 0) {
                indice = imagenes.length - 1;
            }
            cambiarImagen();
        });
    }

    setInterval(() => {
        indice++;
        if (indice >= imagenes.length) {
            indice = 0;
        }
        cambiarImagen();
    }, 5000);
});
// =========================
// PORTADAS FORZADAS INDEX
// =========================

window.addEventListener("load", () => {

    const slide = document.getElementById("slide");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    if (!slide) return;

    const imagenes = [
        "img/portada1.jpg",
        "img/portada2.jpg",
        "img/portada3.jpg"
    ];

    let indice = 0;

    // FORZAR PRIMERA IMAGEN
    slide.src = imagenes[0];
    slide.style.display = "block";
    slide.style.opacity = "1";

    // SIGUIENTE
    if (next) {
        next.onclick = () => {

            indice++;

            if (indice >= imagenes.length) {
                indice = 0;
            }

            slide.src = imagenes[indice];
        };
    }

    // ANTERIOR
    if (prev) {
        prev.onclick = () => {

            indice--;

            if (indice < 0) {
                indice = imagenes.length - 1;
            }

            slide.src = imagenes[indice];
        };
    }

    // AUTOMATICO
    setInterval(() => {

        indice++;

        if (indice >= imagenes.length) {
            indice = 0;
        }

        slide.src = imagenes[indice];

    }, 5000);
});
// =========================
// SLIDER INDEPENDIENTE
// =========================

window.addEventListener("load", () => {

    const slide = document.getElementById("slide");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    if (!slide) return;

    const imagenes = [
        "img/portada1.jpg",
        "img/portada2.jpg",
        "img/portada3.jpg"
    ];

    let indice = 0;

    function mostrarImagen() {
        slide.src = imagenes[indice];
    }

    // SIGUIENTE
    if (next) {
        next.onclick = function () {
            indice++;

            if (indice >= imagenes.length) {
                indice = 0;
            }

            mostrarImagen();
        };
    }

    // ANTERIOR
    if (prev) {
        prev.onclick = function () {
            indice--;

            if (indice < 0) {
                indice = imagenes.length - 1;
            }

            mostrarImagen();
        };
    }

    // AUTOMATICO
    setInterval(() => {

        indice++;

        if (indice >= imagenes.length) {
            indice = 0;
        }

        mostrarImagen();

    }, 5000);
});
// =========================
// SLIDER INDEPENDIENTE
// =========================

window.addEventListener("load", () => {

    const slide = document.getElementById("slide");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    if (!slide) return;

    const imagenes = [
        "imagenes/portada1.jpg",
        "imagenes/portada2.jpg",
        "imagenes/portada3.jpg"
    ];

    let indice = 0;

    function mostrarImagen() {
        slide.src = imagenes[indice];
    }

    // PRIMERA IMAGEN
    mostrarImagen();

    // SIGUIENTE
    if (next) {
        next.onclick = function () {

            indice++;

            if (indice >= imagenes.length) {
                indice = 0;
            }

            mostrarImagen();
        };
    }

    // ANTERIOR
    if (prev) {
        prev.onclick = function () {

            indice--;

            if (indice < 0) {
                indice = imagenes.length - 1;
            }

            mostrarImagen();
        };
    }

    // AUTOMATICO
    setInterval(() => {

        indice++;

        if (indice >= imagenes.length) {
            indice = 0;
        }

        mostrarImagen();

    }, 5000);
});
// =========================
// FLECHAS PORTADA FORZADAS
// =========================

window.addEventListener("load", function () {

    const slide = document.getElementById("slide");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    const imagenes = [
        "imagenes/portada1.jpg",
        "imagenes/portada2.jpg",
        "imagenes/portada3.jpg"
    ];

    let actual = 0;

    function cambiar() {
        slide.src = imagenes[actual];
    }

    if (next) {
        next.addEventListener("click", function () {

            actual++;

            if (actual >= imagenes.length) {
                actual = 0;
            }

            cambiar();
        });
    }

    if (prev) {
        prev.addEventListener("click", function () {

            actual--;

            if (actual < 0) {
                actual = imagenes.length - 1;
            }

            cambiar();
        });
    }
});
// =========================
// SLIDER PORTADA NUEVO
// =========================

window.addEventListener("load", () => {

    const slide = document.getElementById("slide");
    const btnNext = document.querySelector(".next");
    const btnPrev = document.querySelector(".prev");

    // SOLO SI EXISTE EL SLIDER
    if (!slide || !btnNext || !btnPrev) return;

    // IMAGENES
    const imagenes = [
        "imagenes/portada1.jpg",
        "imagenes/portada2.jpg",
        "imagenes/portada3.jpg"
    ];

    let indice = 0;

    // MOSTRAR IMAGEN
    function mostrarImagen() {
        slide.src = imagenes[indice];
    }

    // SIGUIENTE
    btnNext.addEventListener("click", () => {

        indice++;

        if (indice >= imagenes.length) {
            indice = 0;
        }

        mostrarImagen();
    });

    // ANTERIOR
    btnPrev.addEventListener("click", () => {

        indice--;

        if (indice < 0) {
            indice = imagenes.length - 1;
        }

        mostrarImagen();
    });

    // AUTOMATICO
    setInterval(() => {

        indice++;

        if (indice >= imagenes.length) {
            indice = 0;
        }

        mostrarImagen();

    }, 5000);

    // PRIMERA IMAGEN
    mostrarImagen();
});
// =========================
// SLIDER FORZADO PORTADAS
// =========================

window.addEventListener("load", () => {

    const slide = document.getElementById("slide");
    const btnNext = document.querySelector(".next");
    const btnPrev = document.querySelector(".prev");

    if (!slide || !btnNext || !btnPrev) return;

    const imagenes = [
        "imagenes/portada1.jpg",
        "imagenes/portada2.jpg",
        "imagenes/portada3.jpg"
    ];

    let indice = 0;

    // Imagen inicial
    slide.src = imagenes[indice];

    function mostrarImagen() {
        slide.style.opacity = "0";

        setTimeout(() => {
            slide.src = imagenes[indice];
            slide.style.opacity = "1";
        }, 200);
    }

    // Flecha derecha
    btnNext.addEventListener("click", () => {
        indice++;

        if (indice >= imagenes.length) {
            indice = 0;
        }

        mostrarImagen();
    });

    // Flecha izquierda
    btnPrev.addEventListener("click", () => {
        indice--;

        if (indice < 0) {
            indice = imagenes.length - 1;
        }

        mostrarImagen();
    });

    // Automático
    setInterval(() => {
        indice++;

        if (indice >= imagenes.length) {
            indice = 0;
        }

        mostrarImagen();
    }, 5000);

});