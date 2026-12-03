

const MemeImage = ({url}:{url:string}) => {
  return (
    <img src={url} alt="img" className="w-48 h-48 object-contain" />
  )
}

export default MemeImage
