import express from "express"
import cors from "cors"

const app = express()
app.use(cors())
app.use(express.json())

const productos = [
    {
        id: 1,
        nombre: "CPU",
        precio: 150,
    },
    {
        id: 2,
        nombre: "RAM",
        precio: 120,
    },
    {
        id: 3,
        nombre: "teclado",
        precio: 18,
    },

    {
        id: 4,
        nombre: "Ratón",
        precio: 15,
    },

    {
        id: 5,
        nombre: "Monitor",
        precio: 115,
    },
]

app.get("/api/productos", (req, res) => {
    res.json(productos)
})

app.get("/api/productos/:id", (req, res) => {
    const id = Number(req.params.id)
    const producto = productos.find((item) => item.id === id)

    if (!producto) {
        return res.json({ error: "Producto no existe" })
    }

    res.json(producto)
})


app.post("/api/productos", (req, res) => {
    const { nombre, precio } = req.body

    if (!nombre || !precio) {
        return res.json({ error: "Rellena todos los campos" })
    }

    let nuevoId;

    if (productos.length > 0) {
        let ultimoProducto = productos[productos.length - 1];
        nuevoId = ultimoProducto.id + 1;
    }
    else {
        nuevoId = 1;
    }

    const nuevoProducto = {
        id: nuevoId,
        nombre: nombre,
        precio: Number(precio)
    };

    productos.push(nuevoProducto)

    res.json(nuevoProducto)
})


const PORT = process.env.PORT || 3000
app.listen(PORT, () => { console.log(`puerto activo en http://localhost:${PORT}`) })