import Agoun from "../Component/Agoun";
import Footer from "../Component/Footer";


const Agouna = () => {
    return (
        <div className="">
            <Agoun />

            <div className="relative flex p-28 mb-[25rem] ">
                <img src="/37.jpg" alt="" className="h-1/2 w-1/2 rounded-4xl object-cover  transition-transform duration-500 ease-in-out hover:translate-x-4 hover:-translate-y-4"/>

                <div className="absolute left-1/2 top-1/4 transform -translate-x-1/4 bg-white p-10 rounded-xl shadow-xl hover:shadow-2xl w-[40%] mt-48">
                    <h1 className="text-2xl">
                        Situé dans le département du Zou, Agouna est un arrondissement de la commune de Djidja, au Bénin. Il est placé sous l’autorité administrative de
                        <a href="#" className="text-blue-600"> Monsieur Kouloukoui Etchè Cosme</a>, qui veille à la gestion locale et au développement de la communauté.
                        <br /><br />
                        Selon les données du recensement réalisé par l’Institut National de la Statistique et de l’Analyse Économique (INSAE), l’arrondissement comptait 10 763 habitants. Riche en terres fertiles, Agouna est une zone particulièrement favorable à l’agriculture. Les principales cultures y sont le soja, le maïs et le coton, cultivés avec passion et savoir-faire par les habitants.
                        <br /><br />
                        Grâce à ce potentiel agricole, Agouna joue un rôle clé dans la production vivrière et commerciale de la commune de Djidja. Son dynamisme rural, porté par une population laborieuse, en fait un pôle de croissance important, alliant tradition agricole et opportunités économiques.
                    </h1>
                </div>
            </div>

            <div className='mb-32'>
                <p className='text-5xl font-bold text-center text-black mt-[3%] mb-[3%] pb-5'> Les activité pratiqués dans ce milieu</p>
                
                <div className='flex items-center px-40 gap-10'>
                    <div className='w-[50%] '>
                        <img src="/44.jpg" alt="" className='h-screen rounded-4xl object-cover' />
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero!.</p>
                    </div>
                    <div className='w-[50%] '>
                        <img src="/34.webp" alt="" className='h-screen rounded-4xl object-cover' />
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero!.</p>
                    </div>
                    <div className='w-[50%] '>
                        <img src="/17.webp" alt="" className='h-screen rounded-4xl object-cover'/>
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero!.</p>
                    </div>
                </div>           
            </div>

            <div className='flex items-center px-40 mt-24 mb-28'>
                    <div className=''>
                        <h1 className='text-4xl text-center font-bold mb-10'> Leurs marché (dit d'Agounna) </h1>
                        <img src="/38.jpg" alt="" className='h-screen rounded-4xl object-cover w-full mb-16 ' />
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero, illo pariatur blanditiis adipisci officiis odio eos debitis totam vero! Commodi!
                        Ea expedita eum quaerat sint ad. Similique ea dolorum ipsum accusamus dicta, ex aliquam repellat id voluptatibus!.</p>
                    </div>
                   
                </div>
            <Footer />
        </div>
    );
};

export default Agouna;