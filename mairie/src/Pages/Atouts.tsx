import Footer from "../Component/Footer";

const Atouts = () => {
  return (
    <div>
        <div className="max-w-4xl mx-auto p-6 text-gray-800 space-y-10  mt-48">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800 text-center ">
            Atouts de la Commune de Djidja
        </h1>

        <div className="md:flex items-center gap-6 text-2xl">
            <img
            src="/ter.jpg"
            alt="Terres agricoles"
            className="w-full md:w-1/2 rounded-lg shadow-md"
            />
            <p className="md:w-1/2 mt-4 md:mt-0">
            La commune de Djidja bénéficie d'une grande variété de sols, majoritairement ferrugineux tropicaux et riches
            en éléments nutritifs, ce qui en fait une zone très favorable à l’agriculture. Cette fertilité permet une
            production abondante de cultures vivrières telles que le maïs, le manioc, l’igname et le haricot.
            </p>
        </div>

        <div className="md:flex items-center gap-6 flex-row-reverse text-2xl">
            <img
            src="/elev.jpg"
            alt="Élevage à Djidja"
            className="w-full md:w-1/2 rounded-lg shadow-md"
            />
            <p className="md:w-1/2 mt-4 md:mt-0">
            Outre l’agriculture, l’élevage constitue un autre atout majeur. On y trouve des élevages bovins, porcins,
            caprins et de volailles, facilités par la disponibilité de vastes pâturages naturels et la tradition locale.
            </p>
        </div>

        <div className="md:flex items-center gap-6 text-2xl">
            <img
            src="/goud.jpg"
            alt="Route vers Djidja"
            className="w-full md:w-1/2 rounded-lg shadow-md"
            />
            <p className="md:w-1/2 mt-4 md:mt-0">
            Située sur l’axe routier Bohicon–Dogbo, Djidja est bien connectée aux grandes villes du Bénin, ce qui
            facilite l’acheminement des produits agricoles vers les marchés et dynamise le commerce local.
            </p>
        </div>
        </div>
        <Footer/>
    </div>
    
  );
};

export default Atouts;
