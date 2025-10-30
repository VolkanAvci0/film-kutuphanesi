import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import ShowDetail from './components/ShowDetail';
import Footer from './components/Footer';

function App() {
    return (
        <HashRouter>
            <div className="flex flex-col min-h-screen">
                <header className="bg-brand-surface p-4 shadow-lg sticky top-0 z-50">
                    <div className="container mx-auto">
                        <h1 className="text-2xl md:text-3xl font-bold text-brand-primary tracking-wider">
                            Kampüs Film Kulübü
                        </h1>
                        <p className="text-brand-text-secondary text-sm">SDÜ Film Kulübü Gösterim Seçici</p>
                    </div>
                </header>
                <main className="flex-grow container mx-auto p-4 md:p-6">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/show/:id" element={<ShowDetail />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </HashRouter>
    );
}

export default App;
