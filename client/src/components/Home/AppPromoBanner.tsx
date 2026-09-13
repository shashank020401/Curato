import { SiAppstore, SiGoogleplay } from "@icons-pack/react-simple-icons"
import { appPromoBannerData, assets } from "../../assets/assets"



const AppPromoBanner = () => {
    return (

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 my-14 bg-indigo-950 rounded-2xl">

            <div className="flex flex-col md:flex-row items-center justify-between gap-8 xl:px-10">

                {/* Left Side Content */}
                <div className="text-center md:text-left">
                    <h2 className="font-serif text-3xl sm:text-4xl text-white mb-3">{appPromoBannerData.title}</h2>
                    <p className="text-white/70 mb-6 max-w-md">{appPromoBannerData.description}</p>

                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                        <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer" className="px-6 py-3 bg-white text-blue-500 font-semibold rounded-xl hover:bg-blue-100 flex items-center gap-2 transition-colors"> <SiAppstore />App Store</a>
                        <a href="https://play.google.com/store/apps" target="_blank" rel="noreferrer" className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20 flex items-center gap-2"> <SiGoogleplay />Google Play</a>
                    </div>

                </div>

                {/* Right Side Img */}
                <img src={assets.delivery_truck} alt="Delivery Scooty" className="max-w-60 sm:max-w-120 xl:pr-10" />
            </div>

        </section>

    )
}

export default AppPromoBanner