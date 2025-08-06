import Footer from "../Components/Footer"
import Header from "../Components/Header"
import SectionTwo from "../Components/Section2"

function ViewAll(){
    return <div>
           <Header/>
           <h1 className="text-5xl text-center mt-20">View ALL</h1>
           <SectionTwo/>
             <div className="mt-20">
           <Footer/>
           </div>
    </div>
}

export default ViewAll