import muteIcon from "../assets/icons/mute.png";
import unmuteIcon from "../assets/icons/unmute.png";

function AudioButton({ isPlaying, toggleAudio }) {
    return (
        <button
            className="w-18 h-18 mr-20 mt-10 mb-10 bg-purple-400 rounded-full flex justify-center items-center hover:cursor-pointer hover:scale-120 animate-ping"
            style={{ animationDelay: "5s", animationIterationCount: 3, animationDuration: "1.5s" }}
            onClick={toggleAudio}
        >
            {isPlaying ? <img src={muteIcon} alt="Mute" /> : <img src={unmuteIcon} alt="Unmute" />}
        </button>
    );
}

export default AudioButton;
