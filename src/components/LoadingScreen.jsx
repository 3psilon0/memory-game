import { ClipLoader } from "react-spinners"

export default function LoadingScreen() {
    return (
        <div className="font-sans bg-linear-to-r from-purple-900 via-purple-400 to-purple-900 h-lvh flex flex-col justify-center items-center gap-5">
            <ClipLoader
                color={"purple"}
                size={120}
            />
            <h1 className="text-3xl text-slate-200">
                Loading...
            </h1>
        </div>
    );
}