export default function Hills(){
  return (
    <div className="w-full overflow-hidden" style={{transform:'translateY(20%)'}}>
      <svg viewBox="0 0 1440 320" className="w-full" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#9ACD32" />
            <stop offset="100%" stopColor="#4F772D" />
          </linearGradient>
          <linearGradient id="g2" x1="0" x2="1">
            <stop offset="0%" stopColor="#7CB518" />
            <stop offset="100%" stopColor="#31572C" />
          </linearGradient>
        </defs>
        <path d="M0,160 C200,80 300,120 600,120 C900,120 1000,80 1440,160 L1440,320 L0,320 Z" fill="url(#g1)"></path>
        <path d="M0,200 C250,140 400,180 700,160 C1000,140 1100,100 1440,160 L1440,320 L0,320 Z" fill="url(#g2)" opacity="0.95"></path>
      </svg>
    </div>
  )
}
