import Footer from "../Components/Footer"
import Header from "../Components/Header"
import SectionOne from "../Components/Section1"
import SectionTwo from "../Components/Section2"
import SectionThree from "../Components/SectionThre"
import Testinomal from "../Components/Testinomal"


function Home(){
    return <div>
        {/* <Header/> */}
        <Header/>
        <SectionOne/>
        <SectionTwo/>
        <SectionThree/>
        <Testinomal/>
        <div className="mt-16">
        <Footer/>
        </div>
{/*               
      <SectionOne/>
      <SectionTwo/>
    <SectionThree/>
      <Testinomal/> */}

    </div>
}

export default Home