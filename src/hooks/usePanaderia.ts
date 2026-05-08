import { useState, useEffect } from "react"
import { supabase } from "../utils/supabase"

function usePanaderia() {
    const [productos, setProductos] = useState<any[]>([])

    const traer = async () => {
        const { data } = await supabase.from("productos").select("*")
        if (data) {
            setProductos(data)
        }
    }

    const insertar = async (nombre: any, descripcion: any, precio: any, categoria: any) => {
        try {
            const { error } = await supabase.from("productos").insert([{ nombre, descripcion, precio, categoria }])
            if (error) console.log(error)
            await traer()
        } catch (error) {
            console.log(error)
        }
    }

    const actualizar = async (id: any, nombre: any, descripcion: any, precio: any, categoria: any) => {
        try {
            const { error } = await supabase.from("productos").update({ nombre, descripcion, precio, categoria }).eq("id", id)
            if (error) console.log(error)
            await traer()
        } catch (error) {
            console.log(error)
        }
    }

    const eliminar = async (id: any) => {
        try {
            const { error } = await supabase.from("productos").delete().eq("id", id)
            if (error) console.log(error)
            await traer()
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        traer()
    }, [])

    return { productos, insertar, actualizar, eliminar }
}

export default usePanaderia