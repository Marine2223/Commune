import Footer from "../Component/Footer";

const LaMairie = () => {
  return (
    <section>
      <div className="relative h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-70"></div>
        <div className="absolute inset-0 bg-[url('/gouv.jpg')] bg-cover bg-center mix-blend-overlay "></div>
        <div className="relative z-10 flex items-center justify-center h-full flex-col text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white pb-4 md:mt-28">Cœur administratif de Djidja</h1>
          <p className="text-2xl md:text-3xl text-white">La Mairie de Djidja assure la coordination des services municipaux et veille à la bonne gestion du territoire communal.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 text-gray-800 space-y-16 mt-[%] ">
        <h1 className="text-4xl font-bold text-center text-blue-900">La Mairie de Djidja</h1>

        {/* Présentation du Maire */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h2 className="text-2xl font-semibold text-green-700 md:text-3xl">Le Maire</h2>
          <div className="md:flex items-center gap-6">
            <img
              src="/maire.jpg"
              alt="Maire de Djidja"
              className="w-full md:w-1/3 rounded-lg shadow"
            />
            <p className="md:w-2/3 mt-4 md:mt-0 md:text-2xl">
              Le Maire de la commune de Djidja est le premier responsable de l’administration communale. Il veille à la
              mise en œuvre des décisions du conseil communal et à la coordination des actions de développement local. Son
              leadership est essentiel à l’amélioration des conditions de vie des citoyens de Djidja.
            </p>
          </div>
        </div>

        {/* Équipe municipale */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h2 className="text-2xl font-semibold text-green-700 md:text-3xl">L’Équipe Municipale</h2>
          <ul className="list-disc list-inside space-y-1 md:text-2xl">
            <li>1er Adjoint au Maire</li>
            <li>2ème Adjoint au Maire</li>
            <li>Secrétaire Général de la Mairie</li>
            <li>Chefs des services techniques et administratifs</li>
          </ul>
        </div>

        {/* Missions de la Mairie */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h2 className="text-2xl font-semibold text-green-700 md:text-3xl">Les Missions de la Mairie</h2>
          <p className="md:text-2xl">
            La mairie de Djidja a pour mission de gérer l’état civil, d’organiser le développement du territoire, de
            favoriser l’accès aux services sociaux de base, de garantir la transparence dans la gouvernance et d’assurer
            le bien-être de la population.
          </p>
        </div>

        {/* Services disponibles */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h2 className="text-2xl font-semibold text-green-700 md:text-3xl">Les Services Offerts</h2>
          <div className="grid md:grid-cols-2 gap-4 md:text-xl">
            <div className="bg-gray-100 p-4 rounded-md">
              <h3 className="font-bold">État civil</h3>
              <p>Actes de naissance, mariage, décès...</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-md">
              <h3 className="font-bold">Affaires sociales</h3>
              <p>Aide aux personnes vulnérables et soutien communautaire.</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-md">
              <h3 className="font-bold">Service foncier</h3>
              <p>Gestion des documents de propriété et des lotissements.</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-md">
              <h3 className="font-bold">Urbanisme et infrastructures</h3>
              <p>Aménagement, permis de construire, entretien des routes.</p>
            </div>
          </div>
        </div>

        {/* Informations de contact */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-2 text-center">
          <h2 className="text-2xl font-semibold text-green-700">Coordonnées de la Mairie</h2>
          <p><strong>Adresse :</strong> Mairie de Djidja, département du Zou, Bénin</p>
          <p><strong>Téléphone :</strong> +229 XX XX XX XX</p>
          <p><strong>Email :</strong> mairie@djidja.bj</p>
          <p><strong>Heures d’ouverture :</strong> Lundi à Vendredi, 8h à 17h</p>
        </div>
      </div>
      <Footer />
    </section>

  );
};

export default LaMairie;
