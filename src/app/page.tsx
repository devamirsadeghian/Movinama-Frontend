import Navbar from "@/components/layout/Navbar";
import SwiperSlider from "@/components/shared/SwiperSlider";
import FilmSlider from "@/components/shared/FilmSlider";
import Divider from "@/components/ui/Divider";
import Footer from "@/components/layout/Footer";

import type {
    HomeResponse,
} from "@/features/home/types/home.types";

async function getHomeData(): Promise<HomeResponse["data"]> {
    const apiUrl = process.env.LARAVEL_API_URL;

    if (!apiUrl) {
        throw new Error("LARAVEL_API_URL is not configured.");
    }

    const response = await fetch(
        `${apiUrl.replace(/\/+$/, "")}/v1/home`,
        {
            headers: { Accept: "application/json" },
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch home data.");
    }

    const result: HomeResponse = await response.json();

    if (!result.success) {
        throw new Error(result.message);
    }

    return result.data;
}

export default async function Home() {
    let homeData: HomeResponse["data"] = {
        sliders: [],
        most_viewed_movies: [],
        latest_movies: [],
        featured_movies: [],
    };

    try {
        homeData = await getHomeData();
    } catch (error) {
        console.error("Home API Error:", error);
    }

    return (
        <main className="min-h-screen bg-[#090909] text-white">
            <Navbar />

            <div className="mx-auto w-full">
                <SwiperSlider slides={homeData.sliders} />

                <Divider title="جدیدترین فیلم‌ها" />
                <FilmSlider films={homeData.latest_movies} />

                <Divider title="پربازدیدترین فیلم‌ها" />
                <FilmSlider films={homeData.most_viewed_movies} />

                <Divider title="فیلم‌های ویژه" />
                <FilmSlider films={homeData.featured_movies} />
            </div>

            <Footer />
        </main>
    );
}