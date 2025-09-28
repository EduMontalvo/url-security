import { BrowserRouter, Routes, Route } from 'react-router-dom'
import IndexPage from './view/IndexPage'
import History from './view/History'
import Layout from './layouts/Layout'
export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path='/' element={<IndexPage />} index/>
                    <Route path='history' element={<History />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
