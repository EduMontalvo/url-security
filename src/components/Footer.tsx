
export default function Footer() {
    return (
        <div className="bg-zinc-800">
            <div className="w-4/5 mx-auto p-4 flex flex-col my-4 gap-4 justify-between align-center md:flex-row">
                <div className="flex items-center justify-center">
                    <img width="50" height="50" src="https://img.icons8.com/ios-filled/50/circuit.png" alt="circuit" className="bg-white" />
                    <div className="text-3xl mx-2 text-white">
                        <h1>URL<span className=" text-red-500 font-bold text-3xl ml-1 ">Search</span></h1>
                    </div>
                </div>
                <div className="flex items-center justify-center flex-col ">
                    <p className="text-white"><em>Developed by</em> <a className="text-red-500 font-bold" href="https://github.com/edumontalvo" target="_blank" rel="noopener noreferrer">EduMontalvo</a></p>
                </div>
            </div>
            <hr className="border-gray-400 my-4"/>
            <p className="text-zinc-400 text-center text-sm">Copyright © 2024 URL Search. All rights reserved. Thanks to virustotal API for the analysis of the URL's. </p>
        </div>
    )
}
