const CENTER = { x: 210, y: 200 }

const AGENTS = [
  { name: 'PLANNER', x: 210, y: 52, path: 'M210 200 C 176 150, 244 110, 210 52' },
  { name: 'RETRIEVER', x: 354, y: 200, path: 'M210 200 C 260 166, 300 234, 354 200' },
  { name: 'TOOLS', x: 210, y: 348, path: 'M210 200 C 244 250, 176 290, 210 348' },
  { name: 'CRITIC', x: 66, y: 200, path: 'M210 200 C 160 234, 120 166, 66 200' },
]

export default function AgentNetwork() {
  return (
    <div className="viz viz-agents">
      <svg viewBox="0 0 420 400" role="img" aria-label="Orchestrator agent exchanging data with planner, retriever, tools and critic agents">
        <circle className="an-orbit an-spin" cx={CENTER.x} cy={CENTER.y} r="148" />
        <circle className="an-orbit an-spin-back" cx={CENTER.x} cy={CENTER.y} r="92" />

        {AGENTS.map((agent, i) => (
          <g key={agent.name}>
            <path className="an-edge" d={agent.path} />
            {/* request goes out, response comes back */}
            <circle className="viz-pulse an-out" r="4">
              <animateMotion dur="2.8s" begin={`${i * 0.7}s`} repeatCount="indefinite" path={agent.path} />
            </circle>
            <circle className="viz-pulse an-in" r="3">
              <animateMotion dur="2.8s" begin={`${i * 0.7 + 1.4}s`} repeatCount="indefinite" path={agent.path} keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
            </circle>
          </g>
        ))}

        <circle className="an-halo" cx={CENTER.x} cy={CENTER.y} r="46" />
        <circle className="an-core" cx={CENTER.x} cy={CENTER.y} r="44" />
        <text className="an-core-title" x={CENTER.x} y={CENTER.y - 1}>LLM</text>
        <text className="an-core-sub" x={CENTER.x} y={CENTER.y + 14}>ORCHESTRATOR</text>

        {AGENTS.map((agent) => (
          <g key={agent.name} transform={`translate(${agent.x} ${agent.y})`}>
            <rect className="an-node" x="-52" y="-18" width="104" height="36" rx="18" />
            <circle className="an-status" cx="-37" cy="0" r="3.5" />
            <text className="an-label" x="7" y="3.5">{agent.name}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}
