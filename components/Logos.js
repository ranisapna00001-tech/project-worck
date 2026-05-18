export default function Logos(){
  const logos = ['Vimeo','Uber','Stripe','Google','Revolut']
  return (
    <div className="flex gap-8 bg-transparent items-center px-4 py-2">
      {logos.map((l,i)=> (
        <div key={i} className="text-white/90 opacity-80 text-sm">{l}</div>
      ))}
    </div>
  )
}
