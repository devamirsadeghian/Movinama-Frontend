import { Suspense } from "react";
import UpdateUserModal from "@/features/users/components/UpdateUserModal";

type Props = {
    searchParams: Promise<{
        id?: string;
    }>;
};

async function UpdateUserContent({ searchParams }: Props) {
    const { id } = await searchParams;

    return (
        <UpdateUserModal userId={Number(id)} />
    );
}

export default function UpdateUserPage({ searchParams }: Props) {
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
            <UpdateUserContent searchParams={searchParams} />
        </Suspense>
    );
}