function ProductoCard({ id, nombre, descripcion, precio, categoria, setDatosEditar, eliminar }: any) {

    const manejarEliminar = () => {
        const confirmar = window.confirm(`¿Seguro que quieres eliminar "${nombre}"?`)
        if (confirmar) {
            eliminar(id)
        }
    }

    return (
        <div className="card">
            <div className="card-body">
                <h3>{nombre}</h3>
                <p>{descripcion}</p>
                <p className="precio">Precio: ${precio}</p>
                <p className="categoria">Categoría: {categoria}</p>
                <div className="card-actions">
                    <button onClick={() => setDatosEditar({ id, nombre, descripcion, precio, categoria })}>
                        Editar
                    </button>
                    <button onClick={manejarEliminar}>
                        Eliminar
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProductoCard
