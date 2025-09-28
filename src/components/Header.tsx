import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";

import { useLocation } from 'react-router-dom';
import { useAppStore } from "../store/useAppStore";
import { isValidURL } from "../services/URLService";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";

export default function Header() {

    const [url, setUrl] = useState('')

    const { pathname } = useLocation()

    const isHome = useMemo(() => pathname === '/', [pathname])
    const fetchID = useAppStore((state) => state.fetchID)
    const dataID = useAppStore((state) => state.dataID)
    const fetchReports = useAppStore((state) => state.fetchReports)

    const hasID = useAppStore((state) => state.hasID)
    const setID = useAppStore((state) => state.setID)

    const [open, setOpen] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newURL = e.target.value
        setUrl(newURL)
        const isValid = isValidURL(newURL)
        if (isValid) {
            fetchID(newURL);
            setID(isValid)
        } else {
            setID(isValid)
        }
    }
    const handleClick = (e: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
        e.preventDefault()
        const id = dataID.data.id.split('-')[1]
        fetchReports(id)
        setID(false)
        setUrl('')
    }

    const handleClickAbrir = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.preventDefault()
        setOpen(true)
    }
    const handleClickCerrar = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.preventDefault()
        setOpen(false)
    }


    return (
        <>
            <header>
                <div className=" flex flex-row justify-between items-center mt-4 md:w-4/5 m-auto">
                    <div className="flex items-center   ">
                        <img width="50" height="50" src="https://img.icons8.com/ios-filled/50/circuit.png" alt="circuit" />
                        <div className="text-3xl mx-2">
                            <h1>URL<span className=" text-red-500 font-bold text-3xl ml-1 ">Search</span></h1>
                        </div>
                    </div>
                    <div className="flex flex-col text-center">
                        <button className={open ? 'hidden' : 'block md:hidden pr-2 text-2xl'} onClick={handleClickAbrir}><MenuOutlined /></button>
                        <div className={open ? 'block fixed right-0 top-0 h-2/5 w-full bg-zinc-900 opacity-90 pt-6 md:block md:static md:bg-transparent' : 'hidden md:block md:static md:bg-transparent'}>
                            <nav className="flex flex-col md:flex-row md:justify-around w-full  md:w-52 text-lg">
                                <button className="text-end pr-2 pb-8 text-2xl md:hidden text-slate-400" onClick={handleClickCerrar}><CloseOutlined /></button>
                                <NavLink to={"/"} className={({ isActive }) => isActive ? 'text-red-500 font-bold text-left px-5 md:border-b-2 md:border-red-500 md:pb-2 py-2' : 'text-white font-extralight text-left px-5 py-2 md:text-black md:font-normal'}>Busqueda</NavLink>
                                <NavLink to={"/history"} className={({ isActive }) => isActive ? 'text-red-500 font-bold text-left px-5 md:border-b-2 md:border-red-500 md:pb-2 py-2' : 'text-white font-extralight text-left px-5 py-2 md:text-black md:font-normal'}>Historial</NavLink>
                            </nav>
                        </div>
                    </div>
                </div>
                {isHome && (
                    <div className="bg-zinc-700 mx-2 mt-16 p-8 rounded-2xl md:w-4/6 md:mx-auto">
                        <form action="">
                            <div className="flex flex-row items-center py-4 md:px-8">
                                <label htmlFor="" className="text-white font-bold hidden md:block">URL</label>
                                <input type="text" className="mx-2 md:mx-4 h-8 w-full border rounded-md outline-none px-1" placeholder="Ingresa el URL" value={url} onChange={handleChange} />
                                <input type="submit" value={"Analizar"} onClick={handleClick} className={hasID ? ('enabled:text-white bg-red-600 rounded px-2 py-1 cursor-pointer') : ('disabled:text-white bg-red-600 rounded px-2 py-1 opacity-60')} disabled={!hasID} />
                            </div>
                            <div className="text-white text-center">
                                <i className="text-xs">Pega el url que desees analizar y se mostraran los resultados a continuacion.</i>
                            </div>
                        </form>

                    </div>
                )}
            </header>
        </>
    )
}
