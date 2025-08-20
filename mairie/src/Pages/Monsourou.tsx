
import Footer from "../Component/Footer";
import Mons from "../Component/Mons";


const Monsourou = () => {
    return (
        <div className="  ">
            <Mons/>

            <div className="relative flex p-28 mb-[20rem] ">
                <img src="/37.jpg" alt="" className="h-1/2 w-1/2 rounded-4xl object-cover  transition-transform duration-500 ease-in-out hover:translate-x-4 hover:-translate-y-4"/>

                <div className="absolute left-1/2 top-1/4 transform -translate-x-1/4 bg-white p-10 rounded-xl shadow-xl hover:shadow-2xl w-[40%] mt-48">
                    <h1 className="text-2xl">
                    Monsourou est un arrondissement rattaché à la commune de Djidja qui se situe à 18km du centre ville. Il est administré par <a href="" className="text-blue-600">Monsieur XXXXXX</a>, responsable de la gestion locale et du développement communautaire.
                D’après les données du recensement réalisé par l’Institut National de la Statistique et de l’Analyse Économique (INSAE), Monsourou comptait 14 585 habitants. Cet arrondissement se distingue par la fertilité exceptionnelle de ses terres, un atout majeur pour l’agriculture, principale activité économique de la population.
                Grâce à cette richesse naturelle, les habitants de Monsourou cultivent diverses spéculations vivrières et commerciales avec passion et savoir-faire, contribuant ainsi activement à l’économie de la commune. L’agriculture y est plus qu’une activité : c’est une tradition, un mode de vie et une source de fierté collective.
                    </h1>
                </div>
            </div>

            <div className='mb-32'>
                <p className='text-5xl font-bold text-center text-black mt-[3%] mb-[3%] pb-5'> Les activité pratiqués dans ce milieu</p>
                
                <div className='flex items-center px-40 gap-10'>
                    <div className='w-[50%] '>
                        <img src="/43.jpg" alt="" className='h-screen rounded-4xl object-cover' />
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero!.</p>
                    </div>
                    <div className='w-[50%] '>
                        <img src="/44.jpg" alt="" className='h-screen rounded-4xl object-cover' />
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero!.</p>
                    </div>
                    <div className='w-[50%] '>
                        <img src="/42.jpg" alt="" className='h-screen rounded-4xl object-cover'/>
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero!.</p>
                    </div>
                </div>           
            </div>

            

            <Footer />            
        </div>
    );
};

export default Monsourou;