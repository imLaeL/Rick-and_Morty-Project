import Header from "../components/Header";
import { EpisodeCard } from "../components/Card";
import { useEffect, useState } from 'react'

interface Episode {
    id: number
    name: string
    air_date: string
    episode: string
    characters: string[]
}

interface ApiResponse {
    info: {
        count: number
        pages: number
        next: string | null
        prev: string | null
    }
    results: Episode[]
}

interface CharacterMini {
    id: number
    name: string
}


function getIdFromUrl(url: string): string {
    return url.split('/').pop() ?? ''
}

const seasonFilters = [
    { label: 'Todas', value: '' },
    { label: 'T1', value: '01' },
    { label: 'T2', value: '02' },
    { label: 'T3', value: '03' },
    { label: 'T4', value: '04' },
    { label: 'T5', value: '05' },
]

export default function Episodios() {
    const [episodes, setEpisodes] = useState<Episode[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [season, setSeason] = useState('')

    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    const [expanded, setExpanded] = useState<Set<number>>(new Set())
    const [charactersByEpisode, setCharactersByEpisode] = useState<Record<number, CharacterMini[]>>({})
    const [loadingCharacters, setLoadingCharacters] = useState<Set<number>>(new Set())

    useEffect(() => {
        async function fetchEpisodes() {
            try {
                setLoading(true)
                setError(null)

                const params = new URLSearchParams()
                if (season) params.append('episode', `S${season}`)
                params.append('page', String(page))

                const url = `https://rickandmortyapi.com/api/episode?${params.toString()}`

                const response = await fetch(url)

                if (!response.ok) {
                    throw new Error('Nenhum episódio encontrado')
                }

                const data: ApiResponse = await response.json()
                setEpisodes(data.results)
                setTotalPages(data.info.pages)
            } catch (err) {
                setEpisodes([])
                setTotalPages(1)
                setError(err instanceof Error ? err.message : 'Erro desconhecido')
            } finally {
                setLoading(false)
            }
        }

        fetchEpisodes()
    }, [season, page])

    function handleSeasonChange(value: string) {
        setSeason(value)
        setPage(1)
    }

    async function handleToggleCharacters(episode: Episode) {
        const isExpanded = expanded.has(episode.id)

        if (isExpanded) {
            const next = new Set(expanded)
            next.delete(episode.id)
            setExpanded(next)
            return
        }

        const next = new Set(expanded)
        next.add(episode.id)
        setExpanded(next)

        if (charactersByEpisode[episode.id]) return

        try {
            setLoadingCharacters((prev) => new Set(prev).add(episode.id))

            const ids = episode.characters.map(getIdFromUrl).join(',')
            const response = await fetch(`https://rickandmortyapi.com/api/character/${ids}`)
            const data = await response.json()

            const list: CharacterMini[] = Array.isArray(data) ? data : [data]

            setCharactersByEpisode((prev) => ({
                ...prev,
                [episode.id]: list.map((c) => ({ id: c.id, name: c.name })),
            }))
        } catch {
            setCharactersByEpisode((prev) => ({ ...prev, [episode.id]: [] }))
        } finally {
            setLoadingCharacters((prev) => {
                const next = new Set(prev)
                next.delete(episode.id)
                return next
            })
        }
    }
    return (
        <>
            <Header />

            <main className="p-6">
                <div className="max-w-7xl mx-auto px-6 py-8">

                    <h1 className="text-3xl font-bold text-white">Episódios</h1>

                    <p className="text-neutral-400 mt-1">
                        Todos os episódios do universo Rick and Morty
                    </p>

                    {/* filtros */}

                    <div className="flex gap-3 mt-6 flex-wrap">
                        {seasonFilters.map((filter) => (
                            <button
                                key={filter.value}
                                onClick={() => handleSeasonChange(filter.value)}
                                className={`px-4 py-2 rounded-full text-sm cursor-pointer ${season === filter.value
                                        ? 'bg-green-500/10 text-green-500'
                                        : 'bg-neutral-900 text-neutral-400'
                                    }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>

                    {loading && (
                        <p className="text-white mt-6">Carregando...</p>
                    )}

                    {error && (
                        <p className="text-red-500 mt-6">{error}</p>
                    )}

                    {!loading && !error && (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                                {episodes.map((episode) => (
                                    <EpisodeCard
                                        key={episode.id}
                                        code={episode.episode}
                                        name={episode.name}
                                        airDate={episode.air_date}
                                        totalCharacters={episode.characters.length}
                                        isExpanded={expanded.has(episode.id)}
                                        isLoadingCharacters={loadingCharacters.has(episode.id)}
                                        characters={charactersByEpisode[episode.id]}
                                        onToggleCharacters={() => handleToggleCharacters(episode)}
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