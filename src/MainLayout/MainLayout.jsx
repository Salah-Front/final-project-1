import Footer from '../Components/Footer/Footer'
import { Outlet } from 'react-router'
import"./Mainlayout.css"
import Header from '../Components/Header/Header'

export default function MainLayout() {
return (
    <div className="layout">
    <Header />
    <main className="content">
    <Outlet />
    </main>
    <Footer />
    </div>
)
}
