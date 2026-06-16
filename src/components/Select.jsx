import { IoIosArrowDown } from "react-icons/io"

export function Select({options,defaultValue,onSelectChange}){
  return(
    <div className="relative">
      <select onChange = {(e) => onSelectChange(e.target.value)} defaultValue={defaultValue||""} 
      className="appearance-none w-24 h-full bg-white border border-gray-500 outline-0 p-3">
        <option hidden disabled>{defaultValue}</option>
        {options.map(digit => {
          return <option key={digit}>{digit}</option>
        })}
      </select>
      <IoIosArrowDown className="absolute inset-y-0 top-[38%] right-5 pointer-events-none"/>
    </div>
  )
}