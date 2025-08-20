
import { Link } from "react-router-dom";
import ArticleList from "./ArticleList";

const Accueil = () => {
  return (
    <div className="min-h-screen flex flex-col">
    
        <div className='flex  gap-48'>

            <div>
                
                <section className="py-12 bg-gray-100">
                    <div className="max-w-6xl mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold text-blue-900">À propos de la Commune de Djidja</h2>
                    <p className="text-xl mt-4 text-gray-700">
                        Djidja est une commune située au cœur du Bénin, riche de son patrimoine culturel et historique. Elle se distingue
                        par ses ressources naturelles, son agriculture florissante et sa population accueillante.
                    </p>
                    </div>
                </section>

                
                <section className="py-12 bg-white">
                    <div className="max-w-6xl mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold text-blue-900">Nos Atouts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        
                        <div className="bg-amber-100 p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold text-blue-800">Terres Fertiles</h3>
                        <p className="text-lg mt-4 text-gray-700">La commune bénéficie de terres fertiles, idéales pour l'agriculture et le développement économique.</p>
                        </div>
                    
                        <div className="bg-amber-100 p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold text-blue-800">Richesse Culturelle</h3>
                        <p className="text-lg mt-4 text-gray-700">Une diversité culturelle exceptionnelle, avec des fêtes traditionnelles et des pratiques ancestrales.</p>
                        </div>
                    
                        <div className="bg-amber-100 p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold text-blue-800">Développement Durable</h3>
                        <p className="text-lg mt-4 text-gray-700">Djidja s'engage dans des projets de développement durable pour améliorer la qualité de vie de ses habitants.</p>
                        </div>
                    </div>
                    </div>
                </section>

            
                <section className="py-12 bg-gray-200">
                    <div className="max-w-6xl mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold text-blue-900 md:text-3xl">Nos Services</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
    
                        <Link to="/Mairie" className="bg-blue-500 text-white p-6 rounded-lg shadow-md hover:bg-blue-600">
                        <h3 className="text-2xl font-semibold">La Mairie</h3>
                        <p className="mt-4">Découvrez les services administratifs et l’organisation de la mairie de Djidja.</p>
                        </Link>
            
                        <Link to="/Tourisme" className="bg-blue-500 text-white p-6 rounded-lg shadow-md hover:bg-blue-600">
                        <h3 className="text-2xl font-semibold md:text-3xl">Tourisme</h3>
                        <p className="mt-4">Explorez les sites touristiques et les attractions locales de Djidja.</p>
                        </Link>
                
                        <Link to="" className="bg-blue-500 text-white p-6 rounded-lg shadow-md hover:bg-blue-600">
                        <h3 className="text-2xl font-semibold md:text-3xl">Services Locaux</h3>
                        <p className="mt-4">Accédez aux services publics et aux démarches administratives en ligne.</p>
                        </Link>
                    </div>
                    </div>
                </section>

            </div>

            <div className='mt-10 '>
                    <h1 className="text-2xl font-bold pb-5 md:text-3xl">Actualité et évennement</h1>
                    <ArticleList/>
            </div>

        </div>

    </div>
  );
};

export default Accueil;
