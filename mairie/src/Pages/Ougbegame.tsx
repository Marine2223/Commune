import FadeCarousel from '../Component/FadeCarousel';
import Footer from '../Component/Footer';


const Ougbegame = () => {
    return (
        <div className="">
            <FadeCarousel />

            <div className='flex p-28'>
                <img src="/30.jpg" alt="" className='h-1/2 w-1/2 rounded-4xl object-cover'/>
                <div className='flex flex-col items-center justify-center w-7xl  mt-32 shadow-xl hover:shadow-2xl p-5'>
                    <h1 className='text-4xl font-bold mb-12'>À propos d’Oungbègamè</h1>
                    <h1 className='text-3xl'> Oungbègamè est un arrondissement rattaché à la commune de Djidja, située dans le département du Zou, au Bénin. Placé sous l'autorité administrative de la commune, cet arrondissement est dirigé par Monsieur XXXXXX. Il se trouve à environ 8 kilomètres du centre-ville de Djidja, ce qui le rend relativement accessible.

                    L'une des principales richesses naturelles d’Oungbègamè est la présence d’un sol riche en argile, un atout majeur pour le développement local. Cette ressource favorise particulièrement les activités artisanales, notamment la fabrication d’objets d’art et d’ustensiles traditionnels, un savoir-faire transmis de génération en génération.

                    Selon les données issues du recensement général de la population réalisé par l’Institut National de la Statistique et de l’Analyse Économique (INSAE) du Bénin, l’arrondissement comptait 5 122 habitants. Contrairement à la tendance dominante dans les zones rurales, la majorité des habitants d’Oungbègamè se consacre davantage à l’artisanat basé sur l’argile qu’à l’agriculture. Cette spécificité constitue une véritable opportunité pour la valorisation du patrimoine culturel et la promotion du développement économique local, à travers notamment le tourisme artisanal et la création d’emplois.
                    </h1>
                </div>  
            </div>
             
            <div className='mb-32 mt-10 '>
                <p className='text-5xl font-bold text-center text-black mt-[3%] mb-[3%] pb-5'> Les activité pratiqués dans ce milieu</p>
                
                <div className='flex items-center px-40 gap-10'>
                    <div className='w-[50%] '>
                        <img src="/14.jpg" alt="" className='h-screen rounded-4xl object-cover' />
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero!.</p>
                    </div>
                    <div className='w-[50%] '>
                        <img src="/16.jpg" alt="" className='h-screen rounded-4xl object-cover' />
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
                        <h1 className='text-4xl text-center font-bold mb-10'> Leurs marché (dit d'Oungbègamè) </h1>
                        <img src="/19.jpg" alt="" className='h-screen rounded-4xl object-cover w-full mb-16 ' />
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero, illo pariatur blanditiis adipisci officiis odio eos debitis totam vero! Commodi!
                        Ea expedita eum quaerat sint ad. Similique ea dolorum ipsum accusamus dicta, ex aliquam repellat id voluptatibus!.</p>
                    </div>
                   
                </div>    

            <Footer/> 
         
        </div>
    );
};


export default Ougbegame;










