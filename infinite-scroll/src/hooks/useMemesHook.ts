import { useEffect, useState } from "react";
import type { Meme } from "../types/MemeType";

const useMemesHook = () =>{
    // State to maintain memes list
    const [memes, setMemes] = useState<Meme[]>([])
    const [loading, setLoading] = useState<boolean>(false);

    // method to fetch all memes
        const fetchMemes = async () => {
            if(loading) return;
            setLoading(true);
            try {      
                const response = await fetch('https://meme-api.com/gimme/20');
                const json = await response.json();
                setLoading(false);
                setMemes((memes) => [...memes, ...json.memes] );
            } catch (error) {
             console.log(error);   
            }finally{
                setLoading(false)
            }
        }
    
        // method to handle scroll event
        const handleScroll = () =>{
            if(window.innerHeight + window.scrollY >= document.body.scrollHeight){
                fetchMemes();
            }
        }

        useEffect(() => {
            fetchMemes();
            window.addEventListener('scroll', handleScroll)

            return () => window.removeEventListener('scroll', handleScroll)
        }, [])
        
         return { memes, loading };
}

export default useMemesHook;