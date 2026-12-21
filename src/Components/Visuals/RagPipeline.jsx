const STAGES = [
  ['DOCUMENTS', 'ingest'],
  ['EMBEDDINGS', 'chunk + encode'],
  ['VECTOR DB', 'retrieve'],
  ['LLM', 'generate'],
  ['ANSWER', 'grounded'],
]

export default function RagPipeline() {
  return (
    <div className="viz viz-rag">
      <svg viewBox="0 0 300 560" role="img" aria-label="RAG pipeline from documents to embeddings, vector database, LLM and grounded answer">
        <defs>
          <linearGradient id="rag-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d5f269" stopOpacity="0" />
            <stop offset="0.5" stopColor="#d5f269" stopOpacity="0.55" />
            <stop offset="1" stopColor="#d5f269" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="rag-glow">
            <stop offset="0" stopColor="#d5f269" stopOpacity="0.22" />
            <stop offset="1" stopColor="#d5f269" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="100" cy="280" rx="100" ry="270" fill="url(#rag-glow)" />
        <rect className="rag-beam" x="86" y="10" width="28" height="540" fill="url(#rag-beam)" />

        {STAGES.map(([name, note], i) => {
          const y = 56 + i * 112
          return (
            <g key={name}>
              {i < STAGES.length - 1 && <line className="rag-link" x1="100" y1={y + 38} x2="100" y2={y + 86} />}
              <g className="rag-slab" style={{ animationDelay: `${i * 0.6}s` }}>
                <path className="rag-side" d={`M22 ${y} L100 ${y + 28} L178 ${y} L178 ${y + 11} L100 ${y + 39} L22 ${y + 11} Z`} />
                <path className="rag-top" d={`M100 ${y - 28} L178 ${y} L100 ${y + 28} L22 ${y} Z`} />
                <path className="rag-inner" d={`M100 ${y - 14} L139 ${y} L100 ${y + 14} L61 ${y} Z`} />
                <circle className="rag-dot" cx="100" cy={y} r="3.5" />
              </g>
              <line className="rag-leader" x1="180" y1={y} x2="194" y2={y} />
              <text className="rag-name" x="200" y={y - 1}>{name}</text>
              <text className="rag-note" x="200" y={y + 14}>{note}</text>
            </g>
          )
        })}

        {[0, 1, 2].map((i) => (
          <circle key={i} className="viz-pulse rag-particle" r="4">
            <animateMotion dur="4.5s" begin={`${i * 1.5}s`} repeatCount="indefinite" path="M100 56 L100 504" />
          </circle>
        ))}
      </svg>
    </div>
  )
}
