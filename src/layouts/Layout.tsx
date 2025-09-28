import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useAppStore } from '../store/useAppStore'
import { useEffect } from 'react'
export default function Layout() {


    const loadFromStorage = useAppStore((state) => state.loadFromStorage)

    useEffect(() => {
        loadFromStorage()
    },[])

    return (
        <div className='flex flex-col min-h-screen'>
            <Header />
            <div className='flex-grow'>
                <Outlet />
            </div>
            <Footer/>
        </div>
    )
}
