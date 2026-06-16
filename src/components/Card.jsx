
export function Card({shoe,onShoeClick}){
  return (
    <div onClick ={() => onShoeClick(shoe)} className={`${shoe.className} relative flex rounded max-w-xl transition hover:scale-105 cursor-pointer`}>
      <div className="p-5 space-y-4 inline-block dark:text-gray-700">
        <h2 className="text-2xl font:bold whitespace-nowrap md:whitespace-nowrap">{shoe.title}</h2>
        <span className="underline underline-offset-10 text-xl font-normal md:whitespace-nowrap">SHOP NOW +</span>
      </div>
      <img className="h-40 absolute -right-5 w-40  lg:right-5" src={shoe.src} alt="shoe-image" />
    </div>  
  )
}