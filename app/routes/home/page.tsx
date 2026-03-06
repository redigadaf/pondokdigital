import Hero from "./_components/Hero";
import Keunggulan from "./_components/Keunggulan";
import Program from "./_components/Program";
import TentangSingkat from "./_components/TentangSingkat";
import Statistik from "./_components/Statistik";
import Testimoni from "./_components/Testimoni";
import Galeri from "./_components/Galeri";
import CTA from "./_components/CTA";

export default function Home() {
    return (
        <div className="flex flex-col w-full min-h-screen">
            <Hero />
            <Keunggulan />
            <Program />
            <TentangSingkat />
            <Statistik />
            <Testimoni />
            <Galeri />
            <CTA />
        </div>
    );
}
