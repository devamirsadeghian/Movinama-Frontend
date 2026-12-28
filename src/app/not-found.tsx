import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-900 text-white">
            <h1 className="text-8xl font-bold text-orange-500">404</h1>

            <p className="text-gray-300">
                صفحه‌ای که دنبالش هستی پیدا نشد! 🤗
            </p>

            <Link
                href="/"
                className="rounded-lg bg-orange-500 px-5 py-2 text-white hover:bg-orange-600"
            >
                بازگشت به خانه
            </Link>
        </main>
    );
}
