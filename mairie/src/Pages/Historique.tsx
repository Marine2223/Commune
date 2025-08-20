import Footer from "../Component/Footer";

const Historique = () => {
  return (
    <div>
      
      <div className="relative h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-70"></div>
        <div className="absolute inset-0 bg-[url('/0.jpg')] bg-cover bg-center mix-blend-overlay "></div>
        <div className="relative z-10 flex items-center justify-center h-full flex-col text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white pb-4 md:mt-28">Histoire de Djidja</h1>
          {/* <p className="text-2xl md:text-3xl text-white">La Mairie de Djidja assure la coordination des services municipaux et veille à la bonne gestion du territoire communal.</p> */}
        </div>
      </div>

      <section className="max-w-7xl mx-auto p-6 text-gray-800 space-y-10 pt-20 w-full">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 text-center">
          Historique de la Commune de Djidja
        </h1>

        <div className="md:flex items-center  text-2xl">
          <div>
          <h1 className="text-center text-blue-800 font-bold"> Anciennes chefferies</h1>
          <p className="md:w-full mt-4 md:mt-0">
            La commune de Djidja, située dans le département du Zou au centre du Bénin, est riche d’une histoire marquée
            par la tradition, la résilience et l’évolution administrative.
          </p>
          </div>
         
        </div>

        <div className="md:flex items-center gap-6 flex-row-reverse  text-2xl">
          <img
            src="/tradi.jpg"
            alt="Chefferie traditionnelle"
            className="w-full md:w-1/2 rounded-lg shadow-md"
          />
          <p className="md:w-1/2 mt-4 md:mt-0">
            Autrefois simple regroupement de villages, Djidja s’est structurée progressivement autour de la chefferie
            traditionnelle et des échanges agricoles. Elle tire son nom de l’expression fon, <strong>« Dji-djè »</strong>,
            qui signifie littéralement <em>«la recolte a donnée»</em> soulignant ainsi la fertilité territorialle de djidja.
          </p>
        </div>

        <div className="md:flex items-center gap-6  text-2xl">
          <img
            src="/colo.jpg"
            alt="Carte de l’époque coloniale"
            className="w-full md:w-1/2 rounded-lg shadow-md"
          />
          <p className="md:w-1/2 mt-4 md:mt-0">
            Sous la colonisation, Djidja faisait partie du cercle d’Abomey. Elle a été érigée en commune à part entière à
            la faveur de la réforme administrative de 1978, puis consolidée par la décentralisation de 2002.
          </p>
        </div>

        <div className="md:flex items-center gap-6 flex-row-reverse  text-2xl">
          <img
            src="/dev.jpg"
            alt="Développement local"
            className="w-full md:w-1/2 rounded-lg shadow-md"
          />
          <p className="md:w-1/2 mt-4 md:mt-0">
            Aujourd’hui, Djidja est reconnue pour sa diversité culturelle, son dynamisme agricole et ses efforts en matière
            de gouvernance locale. Elle continue d’écrire son histoire à travers ses projets de développement et
            l’engagement de sa population.
          </p>
        </div>
      </section>
      <div className=""> <Footer /> </div>
    </div>

  );
};

export default Historique;
