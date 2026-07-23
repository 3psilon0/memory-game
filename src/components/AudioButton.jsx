import { useState, useRef } from "react";
import muteIcon from "../assets/icons/mute.png";
import unmuteIcon from "../assets/icons/unmute.png";
import bgm from "/audio/bgm.mp3";

function AudioButton() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);

    const initalize = () => {
        audioRef.current.volume = 0.2;
    }
    
    const toggleAudio = () => {
        if (isPlaying) {
            audioRef.current.pause();
        }
        else {
            audioRef.current.play().catch(error => console.log(error));
        }
        setIsPlaying(!isPlaying);
    }

    return (
        <>
            <audio ref={audioRef} src={bgm} onLoadedData={initalize} loop></audio>

            <button className="w-18 h-18 mr-18 mb-15 bg-purple-400 rounded-full flex justify-center items-center hover:cursor-pointer hover:scale-120 animate-ping"  style={{animationDelay: "5s", animationIterationCount: 3, animationDuration: "1.5s"}} onClick={toggleAudio}>
                {isPlaying ? <img src={muteIcon} alt="Mute" /> : <img src={unmuteIcon} alt="Unmute" />}
            </button>
        </>
    );
}

export default AudioButton;