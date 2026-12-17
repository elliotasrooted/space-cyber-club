import { ToastProvider } from './components/Toast'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Zones } from './components/Zones'
import { Equipment } from './components/Equipment'
import { Pricing } from './components/Pricing'
import { Gallery } from './components/Gallery'
import { Contacts } from './components/Contacts'
import { Footer } from './components/Footer'
import { BranchProvider } from './components/BranchContext'

export default function App() {
  return (
    <ToastProvider>
      <BranchProvider>
        <Header />
        <main><Hero /><About /><Zones /><Equipment /><Pricing /><Gallery /><Contacts /></main>
        <Footer />
      </BranchProvider>
    </ToastProvider>
  )
}
