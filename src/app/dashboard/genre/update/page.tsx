import { Suspense } from "react";
import UpdateGenreModal from "@/features/genres/components/UpdateGenreModal";

type Props = {
    searchParams: Promise<{
        id?: string;
    }>;
};

async function UpdateGenreContent({ searchParams }: Props) {
    const { id } = await searchParams;

    return <UpdateGenreModal genreId={Number(id)} />;
}

export default function UpdateGenrePage({ searchParams }: Props) {
    return (
        <Suspense
            fallback={
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
                    <p className="text-zinc-300">
                        در حال بارگذاری...
                    </p>
                </div>
            }
        >
            <UpdateGenreContent searchParams={searchParams} />
        </Suspense>
    );
}