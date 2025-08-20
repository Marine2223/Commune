import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Routes, Route } from 'react-router-dom';
import Navbar from "./Component/Navbar";
import Agouna from './Pages/Agouna';
import Agondji from './Pages/Agondji';
import Dan from './Pages/Dan';
import Djidja from './Pages/Djidja';
import Dohouinme from './Pages/Dohouinme';
import Seto from './Pages/Seto';
import Outo from './Pages/Outo';
import Mougnon from './Pages/Mougnon';
import Monsourou from './Pages/Monsourou';
import Oungbegame from './Pages/Ougbegame';
import Zounkon from './Pages/Zounkon';
import Culture from './Pages/Culture';
import Commune from './Pages/Commune';
import Tourisme from './Pages/Tourisme';
import Gobe from './Pages/Gobe';
// import Service from './Pages/Service';
import Accueil from "./Component/Accueil";
import Publi from "./Component/Publi";
import ArticlePage from "./Component/ArticlePage";
// import  Home  from "./Component/Home";
import Connexion from "./Component/Connexion";
import Register from "./Component/Register";
import Historique from "./Pages/Historique";
import Atouts from "./Pages/Atouts";
import Mairie from "./Pages/Mairie";

const App = () => {
  
  return (
      <div className='flex flex-col min-h-screen'>
        <Navbar/>

        <div className='flex-grow min-h-[calc(100vh-100px)]'>
          <Routes>
            <Route path="/" element={<Accueil />} />
            {/* <Route path="/Home" element={<Home />} /> */}
            <Route path="/ArticlePage" element={<ArticlePage />} />
            <Route path="/Accueil" element={<Accueil />} />
            <Route path="/Publi" element={<Publi />} />
            <Route path="/Agondji" element={<Agondji />} />
            <Route path="/Agouna" element={<Agouna />} />
            <Route path="/Dan" element={<Dan />} />
            <Route path="/Djidja" element={<Djidja />} />
            <Route path="/Dohouinme" element={<Dohouinme />} />
            <Route path="/Seto" element={<Seto />} />
            <Route path="/Outo" element={<Outo />} />
            <Route path="/Mougnon" element={<Mougnon />} />
            <Route path="/Monsourou" element={<Monsourou />} />
            <Route path="/Oungbegame" element={<Oungbegame />} />
            <Route path="/Zounkon" element={<Zounkon />} />
            <Route path="/Culture" element={<Culture />} />
            <Route path="/Commune" element={<Commune />} />
            <Route path="/Tourisme" element={<Tourisme />} />
            <Route path="/Gobe" element={<Gobe />} />
            <Route path="/Connexion" element={<Connexion />} />
            <Route path="/Register" element={<Register />} />
            <Route path="/historique" element={<Historique />} />
            <Route path="/atouts" element={<Atouts />} />
            <Route path="/mairie" element={<Mairie/>} />
          </Routes>
        </div>
      </div>
  );
};

export default App;
