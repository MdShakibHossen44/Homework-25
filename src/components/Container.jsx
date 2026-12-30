


const Container = ({className,children}) => {
  return (
    <div className={`max-w-300 mx-auto ${className}`}>
        {children}
    </div>
  )
}

export default Container