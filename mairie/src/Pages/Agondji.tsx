import Footer from "../Component/Footer";

const Agondji = () => {
    return (
        <div className="mt-48 ">
            <div className="absolute inset-0 bg-black opacity-60"></div>
            <div className="absolute inset-0 bg-[url('/242.jpg')] bg-cover bg-center mix-blend-overlay"></div>
            <div className="relative z-10 flex items-center justify-center h-full flex-col">
                <h1 className="text-8xl font-bold text-center text-white pt-20 pb-5">Arrondissement d'Agondji</h1>
                <p className="text-4xl text-center  text-white">Ici, la terre parle à ceux qui la cultivent. Le palmier y pousse avec fierté, <br /> porté par des mains passionnées et un héritage vivant.</p> 
            </div>
            
            <div className="mt-[30rem] relative flex p-32 ml-28 mb-[35rem] ">
                <img src="/41.jpg" alt="" className="h-1/2 w-1/2 rounded-4xl object-cover  transition-transform duration-500 ease-in-out hover:translate-x-4 hover:-translate-y-4"/>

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
            {/* <div className="mt-[25%] flex p-28">
                <img src="/41.jpg" alt="" className="h-full w-full rounded-4xl object-cover" />
                <div className=" flex flex-col items-center justify-center w-5xl shadow-xl ml-10 hover:shadow-2xl p-5 mt-96 ">
                    <h1 className='text-4xl font-bold mb-12'>À propos d’Agondji</h1>
                    <h1 className=" text-3xl ">Situé dans le département du Zou, Agondji est un arrondissement rattaché à la commune de Djidja, au Bénin. Placé sous la gestion administrative de Monsieur XXXXXX, il est reconnu pour son dynamisme rural et son potentiel agricole.
                    Selon le recensement réalisé par l’Institut National de la Statistique et de l’Analyse Économique (INSAE), Agondji comptait 6 748 habitants. La majorité de la population vit de l’agriculture, avec une prédominance marquée pour la culture du palmier à huile, une ressource précieuse qui façonne l’économie locale.
                    Grâce à la fertilité de ses terres, Agondji offre un environnement propice au développement agricole. Ici, la terre parle à ceux qui la cultivent. Le palmier y pousse avec fierté, porté par des mains passionnées et un héritage vivant. Cet enracinement dans la tradition agricole constitue une véritable force pour un développement durable, fondé sur le respect du savoir-faire local et la valorisation des ressources naturelles.
                    </h1>
                </div>
            </div> */}

            <div className='mb-32 mt-10 '>
                <p className='text-5xl font-bold text-center text-black mt-[3%] mb-[3%] pb-5'> Les spécialités locale</p>  
                <div className='flex items-center px-40 gap-10'>
                    <div className='w-[50%] '>
                        <img src="/27.jpg" alt="" className='h-screen rounded-4xl object-cover' />
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero!.</p>
                    </div>
                    <div className='w-[50%] '>
                        <img src="/28.webp" alt="" className='h-screen rounded-4xl object-cover' />
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero!.</p>
                    </div>
                    <div className='w-[50%] '>
                        <img src="/25.jpg" alt="" className='h-screen rounded-4xl object-cover'/>
                        <p className='text-2xl'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, exercitationem natus explicabo nesciunt saepe illo. Ea est, perspiciatis amet sint, ex dolores, maxime repudiandae aliquam quae veniam eaque optio cumque!
                        Quibusdam hic consequuntur impedit ex porro cupiditate nobis iste illum nulla, consectetur earum obcaecati eveniet ea beatae odio aperiam? Praesentium nisi doloremque magnam ex nulla aliquam assumenda harum consequuntur voluptas.
                        Libero nemo laboriosam cumque soluta adipisci? Aliquam placeat eius accusamus, deserunt aut numquam assumenda modi incidunt ea aperiam libero!.</p>
                    </div>
                </div>           
            </div>

            
            <div className="mt-[5%] "> <Footer/> </div>
        </div>
    );
};

export default Agondji;