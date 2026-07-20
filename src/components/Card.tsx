interface CardPersonagensProps {
  image: string
  name: string
  species: string
  status: 'Alive' | 'Dead' | 'unknown'
}

interface CardLocationProps {
  name: string
  type: string
  dimension: string
  residents: number
}

const typeMap: Record<
  string,
  {
    bg: string,
    text: string
  }
> = {
  Planet: {
    bg: "bg-green-500/10",
    text: "text-green-500",
  },
  "Space station": {
    bg: "bg-blue-500/10",
    text: "text-blue-500",
  },
  Microverse: {
    bg: "bg-yellow-500/10",
    text: "text-yellow-500",
  },
  TV: {
    bg: "bg-purple-500/10",
    text: "text-purple-500",
  },
  Resort: {
    bg: "bg-orange-500/10",
    text: "text-orange-500",
  },
}

const statusMap = {
  Alive: {
    label: 'Vivo',
    dot: 'bg-green-500',
    bg: 'bg-green-500/10',
    text: 'text-green-500',
  },
  Dead: {
    label: 'Morto',
    dot: 'bg-red-500',
    bg: 'bg-red-500/10',
    text: 'text-red-500',
  },
  unknown: {
    label: 'Desconhecido',
    dot: 'bg-neutral-500',
    bg: 'bg-neutral-500/10',
    text: 'text-neutral-400',
  },
}

function CardPersonagens({ image, name, species, status }: CardPersonagensProps) {
  const statusInfo = statusMap[status]

  return (
    <div className="rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800">
      <div className="relative">
        <img src={image} alt={name} className="w-full aspect-square object-cover" />
      </div>

      <div className="p-4">
        <h3 className="text-white font-semibold">{name}</h3>
        <p className="text-purple-400 text-sm mt-1">{species}</p>

        <div className={`flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full ${statusInfo.bg} w-fit`}>
          <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`} />
          <span className={`text-xs font-medium ${statusInfo.text}`}>{statusInfo.label}</span>
        </div>
      </div>
    </div>
  )
}

function CardLocation({
  name,
  type,
  dimension,
  residents,
}: CardLocationProps) {

  const style = typeMap[type] ?? {
    bg: "bg-neutral-500/10",
    text: "text-neutral-400",
  }

  return (
    <div className="rounded-xl bg-neutral-900 border border-neutral-800 p-5">

      <div className="flex justify-between items-center">

        <span className={`px-3 py-1 rounded-full text-sm ${style.bg} ${style.text}`}>
          {type}
        </span>

        <span className="text-sm text-neutral-400">
          {residents} residentes
        </span>

      </div>

      <h3 className="text-white font-semibold text-xl mt-5">
        {name}
      </h3>

      <p className="text-neutral-400 mt-3">
        {dimension}
      </p>

    </div>
  )
}

export { CardPersonagens, CardLocation };