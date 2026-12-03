import type { ReactNode } from "react"
type MemeCardProps = {
    children : ReactNode
}

const MemeCard = ({children}:MemeCardProps) => {
  return (
    <div className="border flex flex-col justify-center items-center rounded-lg p-3 ">
      {children}
    </div>
  )
}

export default MemeCard;
