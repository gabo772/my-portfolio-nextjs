import { Metadata } from "next"

export const metadata:Metadata={
    title:"Sitio no encontrado",
    description:"No se ha encontrado sitio buscado"
}

export default function NotFoundPage(){

    return (
        <div>
            Sitio no encontrado ! 
        </div>
    )
}