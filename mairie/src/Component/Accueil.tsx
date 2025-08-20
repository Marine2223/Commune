import About from "./About";
import Footer from "./Footer";


const Accueil = ()  =>  {
    return (
      <div className="relative h-[40rem] ">
            <div className="absolute inset-0 bg-black opacity-60"></div>
            <div className="absolute inset-0 bg-[url('/0.jpg')] bg-cover bg-center mix-blend-overlay"></div>
            <div className="relative z-10 flex ml-22 justify-center h-full flex-col">
                <h1 className="text-6xl font-bold  text-white  pb-5">Commune de DJIDJA</h1>
                <p className="text-xl   text-white">La deuxième commune la plus étendue du Bénin, la commune de DJIDJA est le grenier du centre-sud</p> 
            </div>
          <About/>
          <Footer/>
      </div>     
    );
}

export default Accueil;