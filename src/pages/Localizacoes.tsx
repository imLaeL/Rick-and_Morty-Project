import Header from "../components/Header";
import { CardLocation } from "../components/Card";
import { useEffect, useState } from "react";

interface Location {
    id: number
    name: string
    type: string
    dimension: string
    residents: string[]
}

interface ApiResponse {
    info: {
        count: number
        pages: number
        next: string | null
        prev: string | null
    }
    results: Location[]
}

const typeFilters = [
    { label: "Todos", value: "" },
    { label: "Planet", value: "Planet" },
    { label: "Space station", value: "Space station" },
    { label: "Microverse", value: "Microverse" },
    { label: "TV", value: "TV" },
    { label: "Resort", value: "Resort" },
]

export default function Localizacoes() {

    const [locations, setLocations] = useState<Location[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const [type, setType] = useState("")

    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    useEffect(() => {

        async function fetchLocations() {

            try {

                setLoading(true)
                setError(null)

                const params = new URLSearchParams()

                if (type) params.append("type", type)

                params.append("page", String(page))

                const response = await fetch(
                    `https://rickandmortyapi.com/api/location?${params.toString()}`
                )

                if (!response.ok) {
                    throw new Error("Nenhuma localização encontrada")
                }

                const data: ApiResponse = await response.json()

                setLocations(data.results)
                setTotalPages(data.info.pages)

            } catch (err) {

                setLocations([])
                setTotalPages(1)

                setError(
                    err instanceof Error ? err.message : "Erro desconhecido"
                )

            } finally {
                setLoading(false)
            }

        }

        fetchLocations()

    }, [type, page])

    function handleTypeChange(value: string) {
        setType(value)
        setPage(1)
    }

    return (
        <>
            <Header />

            <main className="p-6">

                <div className="max-w-7xl mx-auto px-6 py-8">

                    <h1 className="text-3xl font-bold text-white">
                        Localizações
                    </h1>

                    <p className="text-neutral-400 mt-1">
                        Explore todos os lugares do universo Rick and Morty
                    </p>

                    {/* filtros */}

                    <div className="flex gap-3 mt-6 flex-wrap">

                        {typeFilters.map((filter) => (

                            <button
                                key={filter.value}
                                onClick={() => handleTypeChange(filter.value)}
                                className={`px-4 py-2 rounded-full text-sm cursor-pointer ${
                                    type === filter.value
                                        ? "bg-green-500/10 text-green-500"
                                        : "bg-neutral-900 text-neutral-400"
                                }`}
                            >
                                {filter.label}
                            </button>

                        ))}

                    </div>

                    {loading && (
                        <p className="text-white mt-6">
                            Carregando...
                        </p>
                    )}

                    {error && (
                        <p className="text-red-500 mt-6">
                            {error}
                        </p>
                    )}

                    {!loading && !error && (

                        <>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

                                {locations.map((location) => (

                                    <CardLocation
                                        key={location.id}
                                        name={location.name}
                                        type={location.type}
                                        dimension={location.dimension}
                                        residents={location.residents.length}
                                    />

                                ))}

                            </div>

                            {/* Paginação */}

                            <div className="flex items-center justify-center gap-2 mt-8">

                                <button
                                    onClick={() => setPage((p) => p - 1)}
                                    disabled={page === 1}
                                    className="px-3 py-1.5 rounded-lg bg-neutral-900 text-white disabled:opacity-40 cursor-pointer"
                                >
                                    Anterior
                                </button>

                                <span className="text-neutral-400">
                                    Página {page} de {totalPages}
                                </span>

                                <button
                                    onClick={() => setPage((p) => p + 1)}
                                    disabled={page === totalPages}
                                    className="px-3 py-1.5 rounded-lg bg-neutral-900 text-white disabled:opacity-40 cursor-pointer"
                                >
                                    Próxima
                                </button>

                            </div>

                        </>

                    )}

                </div>

            </main>

        </>
    )
}