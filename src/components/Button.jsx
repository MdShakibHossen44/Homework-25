

const Button = ({text,className=" bg-[#1A2235]"}) => {
  return (
    <button className={`py-3.75 px-6.25 text-[#F1F5F9] font-Inter border-2 border-[#243049] font-semibold text-[15px] rounded-[10px] ${className}`}>{text}</button>
  )
}

export default Button