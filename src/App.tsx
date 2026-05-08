import { useState } from "react"
import Formulario from "./components/Formulario"
import ProductoCard from "./components/ProductoCard"
import usePanaderia from "./hooks/usePanaderia"
import "./App.css"

function App() {
    const { productos, insertar, actualizar, eliminar } = usePanaderia()
    const [datosEditar, setDatosEditar] = useState(null)
    const [busqueda, setBusqueda] = useState("")
    const [categoriaFiltro, setCategoriaFiltro] = useState("todas")

    const productosFiltrados = productos
        .filter(p => categoriaFiltro === "todas" || p.categoria === categoriaFiltro)
        .filter(p => p.nombre.toLowerCase().includes(busqueda.toLowerCase()))

    const total = productos.length
    const promedio = productos.length
        ? (productos.reduce((sum, p) => sum + Number(p.precio), 0) / productos.length).toFixed(2)
        : 0

    return (
        <div>
            <h1>LUIGI'S BAKERY </h1>

            <p>Total de productos: {total}</p>
            <p>Precio promedio: ${promedio}</p>

            <Formulario
                insertar={insertar}
                actualizar={actualizar}
                datosEditar={datosEditar}
                setDatosEditar={setDatosEditar}
            />

            <input
                type="text"
                placeholder="Buscar por nombre..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />

            <button onClick={() => setCategoriaFiltro("todas")}>Todos</button>
            <button onClick={() => setCategoriaFiltro("pan")}>Pan</button>
            <button onClick={() => setCategoriaFiltro("pastel")}>Pastel</button>
            <button onClick={() => setCategoriaFiltro("galletas")}>Galletas</button>
            <button onClick={() => setCategoriaFiltro("bebida")}>Bebida</button>

            <div className="card-grid">
                {productosFiltrados.map((p) => (
                    <ProductoCard
                        key={p.id}
                        id={p.id}
                        nombre={p.nombre}
                        descripcion={p.descripcion}
                        precio={p.precio}
                        categoria={p.categoria}
                        setDatosEditar={setDatosEditar}
                        eliminar={eliminar}
                    />
                ))}
            </div>
        </div>
    )
}

export default App
