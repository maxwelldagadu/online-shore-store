import {Card} from './Card.jsx'

export function NewArrivalsSection({shoes,onClickCurrentShoe}){
  return(
    <div className="flex-center text-4xl mt-10 font-bold uppercase flex-col p-4">
      <div className="bg-[url('/lines.png')] bg-center dark:text-white">
        <h2>
          New Arrivals
        </h2>
      </div>
      <div className="grid justify-between gap-10 w-full mt-15 grid-cols-1 md:grid-cols-2 md:gap-y-15 lg:grid-cols-3 lg:gap-y-20 ">
        {shoes.map(shoe => {
          return <Card shoe={shoe} key={shoe.id} onShoeClick={onClickCurrentShoe}/>
        })}
      </div>
    </div>
  )
}