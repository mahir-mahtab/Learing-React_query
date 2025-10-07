import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"


export default function Todos() {
   const query=useQuery({
        queryKey: ['todos'],
        queryFn: async () => {
            const res = await fetch('http://localhost:4000/ping')
            return res.json()
        }
    })
    return (<div>
        hi
        {query?.data.message}
        </div>)
}