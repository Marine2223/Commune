import Footer from "../Component/Footer";

const Tourisme = () => {
    return (
        <section>
            <div className="max-w-5xl mx-auto px-6 py-10 text-gray-800 space-y-16 mt-48">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-blue-800">Tourisme à Djidja</h1>
  
        {/* Introduction */}
        <div className="md:flex items-center gap-6 bg-white p-6 rounded-lg shadow-md md:text-2xl">
          <img src="/0.jpg" alt="Vue de Djidja" className="md:w-1/2 rounded-lg shadow" />
          <div className="md:w-1/2 mt-4 md:mt-0">
            <h1 className="text-center text-blue-800 font-bold"> La ville de Djidja</h1>
            <p>
            Située au cœur du Bénin, la commune de Djidja offre un cadre paisible, entre nature et culture. 
            Elle attire les visiteurs curieux de découvrir ses traditions, ses paysages ruraux et son hospitalité.
            </p>
          </div>
          
        </div>
  
        {/* Sites naturels */}
        <div className="md:flex items-center gap-6 flex-row-reverse bg-white p-6 rounded-lg shadow-md md:text-2xl">
          <img src="/mont.jpg" alt="Sites naturels de Djidja" className="md:w-1/2 rounded-lg shadow" />
            <div className="md:w-1/2 mt-4 md:mt-0">
                <h1 className="text-center text-blue-800 font-bold">Sites naturels de Djidja</h1>
                <p>
                Djidja dispose de collines verdoyantes, de champs agricoles, de palmeraies et de cours d’eau propices à la randonnée. 
                On y trouve aussi des forêts sacrées, riches en biodiversité et empreintes de spiritualité.
                </p>
            </div>
        </div>
  
        {/* Patrimoine culturel */}
        <div className="md:flex items-center gap-6 bg-white p-6 rounded-lg shadow-md md:text-2xl">
            <img src="/tro.jpg" alt="Chefferie traditionnelle" className="md:w-1/2 rounded-lg shadow" />
            <div className="md:w-1/2 mt-4 md:mt-0">
            <h1 className="text-center text-blue-800 font-bold"> Anciennes chefferies</h1>
            <p className="">
            Les anciennes chefferies, autels de culte et places royales témoignent du passé historique de la commune. 
            Ces sites sont des lieux d’enseignement oral et de mémoire pour les habitants comme pour les visiteurs.
          </p>
            </div> 
        </div>
  
        {/* Marchés et vie locale */}
        <div className="md:flex items-center gap-6 flex-row-reverse bg-white p-6 rounded-lg shadow-md md:text-2xl">
          <img src="/38.jpg" alt="Marché de Djidja" className="md:w-1/2 rounded-lg shadow" />
          <div className="md:w-1/2 mt-4 md:mt-0">
                <h1 className="text-center text-blue-800 font-bold"> Le Marché de DJIDJA</h1>
                <p className="">
                Les marchés hebdomadaires sont des lieux de vie animés où l’on découvre les produits locaux, l’artisanat 
                et les spécialités agricoles. Une expérience authentique du quotidien des populations.
                </p>
          </div>
          
        </div>
  
        {/* Manifestations culturelles */}
        <div className="md:flex items-center gap-6 bg-white p-6 rounded-lg shadow-md md:text-2xl">
          <img src="/trou.jpg" alt="Festival traditionnel" className="md:w-1/2 rounded-lg shadow" />
          <div className="md:w-1/2 mt-4 md:mt-0">
          <h1 className="text-center text-blue-800 font-bold"> Festivals traditionnels </h1>
          <p>
            Des festivals culturels et foires agricoles sont régulièrement organisés, mêlant danses, chants, 
            dégustations locales et exposition des talents. Une belle occasion pour les touristes de s’immerger 
            dans l’ambiance festive de la commune.
          </p>
          </div>
          
        </div>
            </div>
            <Footer/>
        </section>
      
    );
  };
  
  export default Tourisme;
  