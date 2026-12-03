import MemeCard from "../components/MemeCard"
import MemeImage from "../components/MemeImage"
import MemeTitle from "../components/MemeTitle"
import useMemesHook from "../hooks/useMemesHook"

const MemesList = () => {
    // Local state variable to store each meme
    const {memes, loading} = useMemesHook()



    return (
        <div className="grid grid-cols-6 gap-2">
            {memes.map((item, index)=>(
            <MemeCard key={index}>
                <MemeImage url={item?.url} />
                <MemeTitle title={item.title} />
            </MemeCard>     
            )) }

             {loading && <h1>Loading</h1>}

        </div>
    )
}

export default MemesList
