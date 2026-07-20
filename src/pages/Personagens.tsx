import Header from "../components/Header";
import { CardPersonagens } from "../components/Card";
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

interface Character {
    id: number
    name: string
    status: 'Alive' | 'Dead' | 'unknown'
    species: string
    image: string
}

interface ApiResponse {
    info: {
        count: number
        pages: number
        next: string | null
        prev: string | null
    }
    results: Character[]
}

const statusFilters = [
    { label: 'Todos', value: '' },
    { label: 'Vivo', value: 'alive' },
    { label: 'Morto', value: 'dead' },
    { label: 'Desconhecido', value: 'unknown' },
]

export default function Personagens() {
    const [characters, setCharacters] = useState<Character[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [search, setSearch] = useState('')
    const [query, setQuery] = useState('')
    const [status, setStatus] = useState('')

    // Paginação
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    useEffect(() => {
        async function fetchCharacters() {
            try {
                setLoading(true)
                setError(null)

                const params = new URLSearchParams()
                if (query) params.append('name', query)
                if (status) params.append('status', status)
                params.append('page', String(page))

                const url = `https://rickandmortyapi.com/api/character?${params.toString()}`

                const response = await fetch(url)

                if (!response.ok) {
                    throw new Error('Nenhum personagem encontrado')
                }

                const data: ApiResponse = await response.json()
                setCharacters(data.results)
                setTotalPages(data.info.pages)
            } catch (err) {
                setCharacters([])
                setTotalPages(1)
                setError(err instanceof Error ? err.message : 'Erro desconhecido')
            } finally {
                setLoading(false)
            }
        }

        fetchCharacters()
    }, [query, status, page])
    function handleSearch(event: FormEvent) {
        event.preventDefault()
        setQuery(search)
        setPage(1) 
    }

    function handleStatusChange(value: string) {
        setStatus(value)
        setPage(1)
    }

    return (
        <>
            <Header />
            <main className="p-6">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <h1 className="text-3xl font-bold text-white">Personagens</h1>
                    <p className="text-neutral-400 mt-1">
                        Explore todos os personagens do universo Rick and Morty
                    </p>

                    <form onSubmit={handleSearch} className="flex gap-3 mt-6">
                        <div className="flex-1 flex items-center gap-2 px-4 rounded-lg bg-neutral-900 border border-neutral-800">
                            <input
                                type="text"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Buscar por nome..."
                                className="w-full bg-transparent py-3 text-white placeholder:text-neutral-500 outline-none"
                            />
                        </div>
                        <button
                            type="submit"
                            className="px-6 rounded-lg bg-green-500 text-black font-medium cursor-pointer"
                        >
                            Buscar
                        </button>
                    </form>

                    <div className="flex gap-3 mt-4">
                        {statusFilters.map((filter) => (
                            <button
                                key={filter.value}
                                onClick={() => handleStatusChange(filter.value)}
                                className={`px-4 py-1.5 rounded-full text-sm cursor-pointer ${
                                    status === filter.value
                                        ? 'bg-green-500/10 text-green-500'
                                        : 'bg-neutral-900 text-neutral-400'
                                }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>

                    {loading && <p className="text-white mt-6">Carregando...</p>}
                    {error && <p className="text-red-500 mt-6">{error}</p>}

                    {!loading && !error && (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
                                {characters.map((character) => (
                                    <CardPersonagens
                                        key={character.id}
                                        image={character.image}
                                        name={character.name}
                                        species={character.species}
                                        status={character.status}
                                    />
                                ))}
                            </div>

                            {/* Paginação */}
                            <div className="flex items-center justify-center gap-2 mt-8">
                                <button
                                    onClick={() => setPage((p) => p - 1)}
                                    disabled={page === 1}
                                    className="px-3 py-1.5 text-white rounded-lg bg-neutral-900 text-neutral-400 text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    Anterior
                                </button>

                                <span className="text-neutral-400 text-sm px-2">
                                    Página {page} de {totalPages}
                                </span>

                                <button
                                    onClick={() => setPage((p) => p + 1)}
                                    disabled={page === totalPages}
                                    className="px-3 py-1.5 text-white rounded-lg bg-neutral-900 text-neutral-400 text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    Próxima
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </main>
        </>
    );
}