import Footer from "../Component/Footer";

const Culture = () => {
    return (
        <section>
            <div className="max-w-5xl mx-auto px-6 py-10 text-gray-800 space-y-16 mt-48">
        <h1 className="text-4xl font-bold text-center text-blue-900">Culture et Traditions à Djidja</h1>
  
        {/* Racines culturelles */}
        <div className=" items-center gap-6 bg-white p-6 rounded-lg md:text-2xl">
          <p className="md:w-full mt-4 md:mt-0">
            Djidja est majoritairement peuplée de Fon, un peuple riche de valeurs ancestrales. La langue la plus parlée est le fon, 
            même si le français est utilisé dans les administrations. Le respect des anciens, la solidarité et les rites initiatiques 
            rythment la vie des habitants.
          </p>
        </div>
  
        {/* Traditions et fêtes */}
        <div className="md:flex items-center gap-6 flex-row-reverse bg-white p-6 rounded-lg shadow-md md:text-2xl">
          <img src="/trad.jpg" alt="Fête traditionnelle" className="md:w-1/2 rounded-lg shadow" />
          <p className="md:w-1/2 mt-4 md:mt-0">
            Les cérémonies de mariage et funérailles traditionnelles sont empreintes de symboles forts. La commune célèbre également 
            chaque année des fêtes locales mettant en valeur la danse, la musique et les tenues traditionnelles.
          </p>
        </div>
  
        {/* Artisanat */}
        <div className="md:flex items-center gap-6 bg-white p-6 rounded-lg shadow-md md:text-2xl">
          <img src="/art.jpg" alt="Artisanat de Djidja" className="md:w-1/2 rounded-lg shadow" />
          <p className="md:w-1/2 mt-4 md:mt-0">
            L’artisanat local est riche : poterie, tissage, travail du bois et sculpture sont transmis de génération en génération. 
            Ces savoir-faire sont aussi une source de revenu pour de nombreuses familles.
          </p>
        </div>
  
        {/* Masques et danses */}
        <div className="md:flex items-center gap-6 flex-row-reverse bg-white p-6 rounded-lg shadow-md md:text-2xl">
          <img src="/danss.jpg" alt="Danse traditionnelle" className="md:w-1/2 rounded-lg shadow" />
          <p className="md:w-1/2 mt-4 md:mt-0">
            Des troupes folkloriques locales animent les grands événements communaux avec des danses, chants et masques, 
            représentant les esprits ou ancêtres selon la tradition.
          </p>
        </div>
            </div>
            <Footer/>
        </section>
    );
  };
  
  export default Culture;
  