"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Avatar from "@mui/material/Avatar";

import {
    useGetProfileQuery,
    useLogoutMutation,
} from "@/features/auth/api/authApi";

const ADMIN_ROLE = "admin";

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    const router = useRouter();

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // دریافت اطلاعات کاربر از API
    const {
        data,
        isLoading,
        isError,
    } = useGetProfileQuery();

    // Mutation خروج
    const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();

    const user = data?.data?.user;

    // بررسی نقش ادمین از روی نقش‌های دریافتی از Laravel
    const isAdmin = user?.roles?.includes(ADMIN_ROLE) ?? false;

    // بستن Dropdown با کلیک بیرون یا Escape
    useEffect(() => {
        if (!isDropdownOpen) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsDropdownOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [isDropdownOpen]);

    // خروج از حساب کاربری
    const handleLogout = async () => {
        try {
            await logout().unwrap();

            setIsDropdownOpen(false);

            router.replace("/");
            router.refresh();
        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    return (
        <nav
            dir="rtl"
            className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#090909]/95 px-4 py-4 text-white shadow-lg shadow-black/20 backdrop-blur-xl sm:px-8"
        >
            <div className="mx-auto flex w-full max-w-7xl flex-row items-center justify-between">

                {/* Logo */}
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-2 text-lg font-extrabold text-white no-underline"
                >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 shadow-lg shadow-red-600/20">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="h-6 w-6"
                        >
                            <rect
                                x="3"
                                y="3"
                                width="18"
                                height="18"
                                rx="3"
                            />
                            <path d="M7 3v18M17 3v18M3 8h4M17 8h4M3 16h4M17 16h4" />
                        </svg>
                    </span>

                    <span>
                        مووی <span className="text-red-500">نما</span>
                    </span>
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center gap-2 sm:gap-6">
                    <Link
                        href="/"
                        className="rounded-lg px-3 py-2 text-sm font-medium text-white transition duration-300 hover:bg-white/5 hover:text-red-500"
                    >
                        خانه
                    </Link>

                    <Link
                        href="/films"
                        className="rounded-lg px-3 py-2 text-sm font-medium text-gray-400 transition duration-300 hover:bg-white/5 hover:text-red-500"
                    >
                        فیلم‌ها
                    </Link>


                </div>

                {/* Authentication */}
                <div className="relative flex shrink-0 items-center gap-2">

                    {!isMounted || isLoading ? (
                        // Loading
                        <div className="h-10 w-24 animate-pulse rounded-lg bg-white/10" />
                    ) : user && !isError ? (
                        // Authenticated User
                        <div ref={dropdownRef} className="relative">

                            {/* Avatar Button */}
                            <button
                                type="button"
                                onClick={() =>
                                    setIsDropdownOpen((prev) => !prev)
                                }
                                aria-expanded={isDropdownOpen}
                                aria-haspopup="menu"
                                aria-label="منوی حساب کاربری"
                                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-2 transition hover:border-red-500/30 hover:bg-white/10"
                            >
                                <Avatar
                                    src={user.photo || undefined}
                                    alt={user.name || user.username}
                                    sx={{
                                        width: 36,
                                        height: 36,
                                        bgcolor: "#b91c1c",
                                        fontSize: 14,
                                    }}
                                >

                                </Avatar>
                            </button>

                            {/* Dropdown Menu */}
                            {isDropdownOpen && (
                                <div
                                    role="menu"
                                    className="absolute left-0 top-full z-50 mt-3 w-40 overflow-hidden rounded-xl border border-white/10 bg-[#181818] p-2 shadow-2xl shadow-black/40"
                                >

                                    {/* Admin Dashboard */}
                                    {isAdmin && (
                                        <Link
                                            href="/dashboard"
                                            role="menuitem"
                                            onClick={() =>
                                                setIsDropdownOpen(false)
                                            }
                                            className="mt-2 flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-yellow-400 transition hover:bg-yellow-500/10 hover:text-yellow-300"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                                className="h-5 w-5"
                                            >
                                                <rect x="3" y="3" width="7" height="7" rx="1" />
                                                <rect x="14" y="3" width="7" height="7" rx="1" />
                                                <rect x="3" y="14" width="7" height="7" rx="1" />
                                                <rect x="14" y="14" width="7" height="7" rx="1" />
                                            </svg>

                                            داشبورد ادمین
                                        </Link>
                                    )}

                                    {/* Profile */}
                                    <Link
                                        href={`/profile/${encodeURIComponent(user.username)}`}
                                        role="menuitem"
                                        onClick={() =>
                                            setIsDropdownOpen(false)
                                        }
                                        className="mt-1 flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            className="h-5 w-5"
                                        >
                                            <circle cx="12" cy="8" r="4" />
                                            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                                        </svg>
                                         پروفایل کاربری
                                    </Link>


                                    {/* Watchlist */}
                                    <Link
                                        href="/watchlist"
                                        role="menuitem"
                                        onClick={() => setIsDropdownOpen(false)}
                                        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            className="h-5 w-5"
                                        >
                                            <path d="M5 4h14v17l-7-4-7 4V4z" />
                                        </svg>

                                        لیست تماشا
                                    </Link>


                                    {/* Logout */}
                                    <button
                                        type="button"
                                        role="menuitem"
                                        onClick={handleLogout}
                                        disabled={isLoggingOut}
                                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-right text-sm text-red-400 transition hover:bg-red-600/10 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            className="h-5 w-5"
                                        >
                                            <path d="M10 17l5-5-5-5M15 12H3" />
                                            <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
                                        </svg>

                                        {isLoggingOut
                                            ? "در حال خروج..."
                                            : "خروج از حساب"}
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        // Guest User
                        <>
                            <Link
                                href="/auth/login"
                                className="rounded-lg border border-red-600/40 bg-red-600/10 px-4 py-2 text-sm font-medium text-red-400 transition duration-300 hover:bg-red-600 hover:text-white"
                            >
                                ورود
                            </Link>

                            <Link
                                href="/auth/register"
                                className="rounded-lg border border-red-600/40 bg-red-600/10 px-4 py-2 text-sm font-medium text-red-400 transition duration-300 hover:bg-red-600 hover:text-white"
                            >
                                ثبت نام
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
