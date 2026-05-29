// Ejercicio 1

function Libro(titulo, autor) {
    this.prestado = false;
    this.titulo = titulo;
    this.autor = autor;

    this.prestar = function () {
        if (this.prestado === false) {
            console.log("Prestar libro");
            this.prestado = true

        } else {
            console.error("El libro ya esta prestado.")
        }
    }
}

const libro1 = new Libro("Cartas del diablo a su sobrino", "C.S Lewis");
const libro2 = new Libro("Fe razonable", "William Lane Craig");
libro1.prestar();
libro1.prestar();
libro2.prestar();
libro2.prestar();

// Ejercicio 2

function ListaCompras() {
    this.productos = [];

    this.agregar = function () {
        this.productos.push("Tarjeta Gráfica");
        this.productos.push("Tarjeta Madre");
        this.productos.push("Tarjeta Procesador");
    };

    this.mostrar = function () {
        for (let i = 0; i < this.productos.length; i++) {
            console.log(`${i + 1}. ${this.productos[i]}`);
        }
    }
}

const listaCompras = new ListaCompras();
listaCompras.agregar();
listaCompras.mostrar();

// Ejercicio 3 

function Reproductor() {
    this.estado = "detenido";

    this.play = function () {
        if (this.estado === "detenido" || this.estado === "pausado") {
            this.estado = "reproduciendo"
            console.log("Reproduciendo música...");
        }
        else if (this.estado === "reproduciendo") {
            console.log("ya se está reproduciendo música");
        }
    }

    this.pausar = function () {
        if (this.estado === "reproduciendo") {
            this.estado = "pausado";
            console.log("Música pausada");
        } else {
            console.log("No hay música reproduciéndose");
        }
    }

    this.detener = function () {
        this.estado = "detenido";
        console.log("Música detenida.");

    }
}

const reproductor = new Reproductor();

reproductor.play();
reproductor.play();
reproductor.pausar();
reproductor.detener();

// Ejercicio 4

function Carrito() {
    this.productos = [];
    this.total = 0;

    this.agregarProducto = function (nombre, precio) {
        this.productos.push(nombre);
        this.total = this.total + precio;
    }

    this.calcularDescuento = function () {
        if (this.total > 100) {
            console.log("total inicial:", this.total);
            this.total = this.total - this.total * 0.1
            console.log("total con descuento:", this.total);

        } else if (this.total > 50 && this.total <= 100) {
            console.log("total inicial:", this.total);
            this.total = this.total - this.total * 0.05
            console.log("total con descuento:", this.total);

        } else {
            console.log("total:", this.total);
            console.log("sin descuento");
            
        }
    }

}

const carrito = new Carrito();

carrito.agregarProducto("huevo", 500)
carrito.agregarProducto("leche", 4000)
carrito.agregarProducto("chocolate", 2000)
carrito.calcularDescuento();