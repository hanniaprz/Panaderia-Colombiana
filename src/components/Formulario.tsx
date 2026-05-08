import { useState, useEffect } from "react"

function Formulario({ insertar, actualizar, datosEditar, setDatosEditar }: any) {
    const [nombre, setNombre]           = useState(datosEditar?.nombre ?? "")
    const [descripcion, setDescripcion] = useState(datosEditar?.descripcion ?? "")
    const [precio, setPrecio]           = useState(datosEditar?.precio ?? "")
    const [categoria, setCategoria]     = useState(datosEditar?.categoria ?? "pan")

    useEffect(() => {
        if (datosEditar) {
            setNombre(datosEditar.nombre)
            setDescripcion(datosEditar.descripcion)
            setPrecio(datosEditar.precio)
            setCategoria(datosEditar.categoria)
        } else {
            setNombre("")
            setDescripcion("")
            setPrecio("")
            setCategoria("pan")
        }
    }, [datosEditar])

    const manejarSubmit = (e: any) => {
        e.preventDefault()

        if (datosEditar) {
            actualizar(datosEditar.id, nombre, descripcion, precio, categoria)
            setDatosEditar(null)
        } else {
            insertar(nombre, descripcion, precio, categoria)
        }

        setNombre("")
        setDescripcion("")
        setPrecio("")
        setCategoria("pan")
    }

    return (
        <div>
            <form onSubmit={manejarSubmit}>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Descripción"
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Precio"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                />
                <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                    <option value="pan">Pan</option>
                    <option value="pastel">Pastel</option>
                    <option value="galletas">Galletas</option>
                    <option value="bebida">Bebida</option>
                </select>
                <button type="submit">
                    {datosEditar ? "Actualizar" : "Guardar"}
                </button>
                {datosEditar && (
                    <button type="button" onClick={() => setDatosEditar(null)}>
                        Cancelar
                    </button>
                )}
            </form>
        </div>
    )
}

export default Formulario