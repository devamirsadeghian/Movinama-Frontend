import { Suspense } from "react";
import UpdateSliderModal from "@/features/sliders/components/UpdateSliderModal";

type Props = {
    searchParams: Promise<{
        id?: string;
    }>;
};

async function UpdateSliderContent({ searchParams }: Props) {
    const { id } = await searchParams;

    return <UpdateSliderModal sliderId={Number(id)} />;
}

export default function UpdateSliderPage({ searchParams }: Props) {
    return (
        <Suspense
            fallback={
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
                    <p className="text-sm text-zinc-400">
                        در حال بارگذاری...
                    </p>
                </div>
            }
        >
            <UpdateSliderContent searchParams={searchParams} />
        </Suspense>
    );
}