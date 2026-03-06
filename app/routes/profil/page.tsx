import ProfilHero from "@/app/routes/profil/_components/ProfilHero";
import Sejarah from "@/app/routes/profil/_components/Sejarah";
import VisiMisi from "@/app/routes/profil/_components/VisiMisi";
import Pengurus from "@/app/routes/profil/_components/Pengurus";
import CTA from "@/app/routes/home/_components/CTA";

export default function ProfilPage() {
    return (
        <div className="flex flex-col w-full min-h-screen">
            <ProfilHero />
            <Sejarah />
            <VisiMisi />
            <Pengurus />
            <CTA />
        </div>
    );
}
