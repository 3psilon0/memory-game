import pokemonLogo from "/logo.png";

function MainMenu({ startGame }) {
    return (
        <div className="grow flex flex-col justify-center items-center">
            <div className="flex flex-col justify-center items-center">
                <img className="w-2xl h-2xl animate-pulse" style={{animationDuration: "2"}} src={pokemonLogo} alt="Pokemon Logo" />
                <h1 className="text-4xl text-slate-100 tracking-widest">
                    MEMORY GAME
                </h1>
            </div>
            <div className="flex flex-col items-center gap-8 py-15 mt-15 w-3xl bg-purple-700/60 rounded-4xl bg-clip-padding backdrop-filter backdrop-blur-lg">
                <p className="text-slate-300 text-4xl text-center tracking-wide leading-relaxed">
                    Catch all the Ghost pokemon. <br></br> Do not click on the same one twice!
                </p>

                <div className="flex gap-4">
                    <p className="w-30 h-15 bg-yellow-500 text-purple-600 text-2xl m-4 px-4 py-2 rounded-xl border-blue-600 border-4 flex justify-center items-center hover:cursor-pointer hover:-translate-y-4 transition-all" onClick={startGame('easy')}>
                        Easy
                    </p>

                    <p className="w-30 h-15 bg-yellow-500 text-purple-600 text-2xl m-4 px-4 py-2 rounded-xl border-blue-600 border-4 flex justify-center items-center hover:cursor-pointer hover:-translate-y-4 transition-all" onClick={startGame('medium')}>
                        Medium
                    </p>

                    <p className="w-30 h-15 bg-yellow-500 text-purple-600 text-2xl m-4 px-4 py-2 rounded-xl border-blue-600 border-4 flex justify-center items-center hover:cursor-pointer hover:-translate-y-4 transition-all" onClick={startGame('hard')}>
                        Hard
                    </p>
                </div>
            </div>
        </div>
    );
}

export default MainMenu;
