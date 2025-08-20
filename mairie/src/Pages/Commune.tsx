import Footer from '../Component/Footer';

const Commune = () => {
    return (
        <div className='mt-48'>
            <div className="absolute inset-0 bg-black opacity-60"></div>
            <div className="absolute inset-0 bg-[url('/23.jpg')] bg-cover bg-center mix-blend-overlay"></div>
            <div className="relative z-10 flex items-center justify-center h-full flex-col">
                <h1 className="text-7xl font-bold text-center text-white pt-20 pb-5">Le centre ville de la commune de DJIDJA,</h1>
                <p className="text-2xl font-bold text-center  text-white"> à la fois dynamique et en pleine expansion, constitue le cœur des activités commerciales, culturelles et administratives de la localité. </p> 
            </div>
            <div className=' flex justify-center p-10 mx-56 items-center mb-48 mt-[30%] bg-amber-100 rounded-3xl'>
                <div className=''>
                    <p className=' text-5xl font-bold'>Mot de Bienvenue du maire</p>
                    <p className="text-2xl">Bienvenue à Djidja! <br />Djidja, terre nourricière du Zou <br /> En tant que Maire de la commune de Djidja, je suis fier de vous présenter notre belle localité comme une destination incontournable pour les voyageurs en quête d’authenticité, de traditions rurales et de richesse agricole dans le centre du Bénin.

                    Nichée au cœur du département du Zou, Djidja est bien plus qu’une simple commune : c’est un véritable grenier agricole où la terre fertile et le savoir-faire des populations donnent naissance à une abondance de produits vivriers. Maïs, igname, manioc, haricot, coton, anacarde et bien d’autres cultures y prospèrent, faisant de Djidja un pilier de l’économie agraire régionale.

                    Notre commune, marquée par la diversité de ses terroirs et la richesse de ses traditions, offre un cadre de vie paisible, rythmé par les saisons agricoles, les marchés locaux animés et les fêtes populaires. Les marchés hebdomadaires, véritables lieux de rencontre et d’échanges, vous feront découvrir les saveurs du terroir et les produits issus de notre artisanat local.

                    Djidja, c’est aussi un patrimoine culturel vivant avec ses danses traditionnelles, ses cérémonies de réjouissance et ses pratiques ancestrales qui renforcent le lien communautaire. Nos artistes, nos tisserands et nos femmes transformatrices de produits agricoles participent activement à l’essor culturel et économique de la commune.

                    Par ailleurs, notre commune regorge de paysages naturels à découvrir : des champs à perte de vue, des rivières tranquilles propices à la détente, et une nature généreuse qui invite à la contemplation. Que vous soyez amateur de randonnée, curieux du monde rural ou passionné d’agrotourisme, Djidja vous ouvre ses portes avec chaleur et simplicité.

                    Et que dire de notre gastronomie locale ? Vous y goûterez des mets authentiques tels que l’igname pilée « Sokuru », la pâte « Dibu », l’akassa « Mɔɔbu », la bouillie « Koko » ou encore le fameux « Wasa wasa » à base d’igname. Autant de spécialités qui ravissent les papilles et reflètent l’abondance de notre terre.

                    Je vous invite chaleureusement à venir découvrir Djidja, une commune où la tradition et l’agriculture se conjuguent pour offrir une expérience inoubliable, au cœur d’un Bénin authentique et accueillant.<br />Le Maire de Djidja. 
                    </p>
                </div>
                <img src="/maire.jpg" alt="" className='h-screen rounded-3xl' />
            </div>
            <h1>Djidja [dʒi.dʒa] est une ville, un arrondissement et une commune du département du Zou , au sud-ouest du Bénin . La commune couvre une superficie de 2 184 kilomètres carrés et comptait 123 542 habitants en 2013.

                Géographie
                Djidja (Djomla) est située à 24 kilomètres au nord-est d' Abomey et à 163 kilomètres de Cotonou . Elle est délimitée au sud-ouest par le Couffo , à l'est par les communes de Za-Kpota et de Cove , et au nord par les Collines . Une route principale la traverse du sud au nord, mais elle est difficilement praticable pendant la saison des pluies, obligeant tous les usagers à respecter une vitesse moyenne de sécurité d'environ 40 km/h (environ 25 minutes de trajet depuis Abomey). [ 3 ]

                Djidja est cosmopolite et compte une population de 84 590 habitants répartis sur une superficie de 2184km².

                Divisions administratives
                Djidja est subdivisée en 12 arrondissements ; Djidja, Agondji , Agouna , Dan , Dohouimè , Gobé , Oungbègamè , Monsourou , Mougnon , Outo , Setto , Zoukou . Ils contiennent 64 villages et 11 quartiers urbains. [ 1 ]

                Économie
                90% de la population est engagée dans des activités agricoles suivies du commerce, du transport et de l'artisanat. [ 3 ] 147 300 000 hectares de terres sont consacrés à l'agriculture, ce qui représente 38,76% de la population totale. [ 1 ] Les principales cultures cultivées sont le maïs , le coton , le niébé , l'arachide , l'igname et le manioc . [ 1 ]

</h1>
            <Footer/>
        </div>
    );
};

export default Commune;