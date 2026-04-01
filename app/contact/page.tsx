import Branches from "../components/contactPageComponents/Branches";
import ContactHero from "../components/contactPageComponents/ContactHero";
import HeadOffice from "../components/contactPageComponents/HeadOffice";
import MapSection from "../components/contactPageComponents/MapSection";

export default function page() {
    return (
        <>
            <ContactHero />
            <HeadOffice />
            <Branches />
            <MapSection />
        </>
    )
}
