"use client";

import Link from "next/link";

const Footer = () => {
  const genres = [
    "اکشن",
    "درام",
    "کمدی",
    "معمایی",
    "فانتزی",
    "ترسناک",
    "علمی تخیلی",
    "ماجراجویی",
  ];

  return (

      <div className="w-full">

        <div
            style={{
              width: "100%",
              height: "1px",
              background: "linear-gradient(to right, #dc2626, #513b3b)",
              boxShadow: "0 0 8px 1px rgba(220, 38, 38, 0.35)",
              position: "relative",
              zIndex: 10,
            }}
        />


        {/*image*/}
        <img
            src="/assets/images/footer-bg.png"
            alt="Footer background"
            className="w-full h-auto"
            style={{
              height : 300,
            }}
        />

        <div
            style={{
              width: "100%",
              height: "1px",
              background: "linear-gradient(to right, #dc2626, #513b3b)",
              boxShadow: "0 0 8px 1px rgba(220, 38, 38, 0.35)",
              position: "relative",
              zIndex: 10,
            }}
        />


        <div className="grid grid-cols-4 gap-4 px-5 mt-10 mb-20">
          <div>
            <div>
              <Link
                  href="/"
                  className="mb-5 flex w-fit items-center gap-3 text-xl font-extrabold"
              >
                       <span
                           className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 shadow-lg shadow-red-600/20">
                         <svg
                             xmlns="http://www.w3.org/2000/svg"
                             viewBox="0 0 24 24"
                             fill="none"
                             stroke="currentColor"
                             strokeWidth="2"
                             className="h-7 w-7"
                         >
                           <rect x="3" y="3" width="18" height="18" rx="3"/>
                           <path d="M7 3v18M17 3v18M3 8h4M17 8h4M3 16h4M17 16h4"/>
                         </svg>
                       </span>

                <span className="text-3xl">
                         مووی <span className="text-red-500 text-3xl">نما</span>
                       </span>
              </Link>

              <p className="text-sm leading-8 text-gray-400">
                موویناما، همراه شما در دنیای بی‌پایان سینما.
                <br />
                جدیدترین فیلم‌ها و سریال‌ها را کشف کنید.
                <br />
                تجربه‌ای متفاوت از دنیای سرگرمی داشته باشید.
              </p>


              {/* Social Media */}
              <div className="mt-6 flex items-center gap-3">

                {/* X (Instagram) */}
                <Link
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="اینستاگرام"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-red-500/50 hover:bg-red-600 hover:text-white"
                >
                  <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="18" cy="6" r="1" fill="currentColor"/>
                  </svg>
                </Link>

                {/* X (Telegram) */}
                <Link
                    href="https://t.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="تلگرام"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-red-500/50 hover:bg-red-600 hover:text-white"
                >
                  <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                  >
                    <path
                        d="M21.5 3.5 18.3 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.6.6-1.2.6l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6.5 13.7l-4.9-1.5c-1.1-.3-1.1-1 .2-1.5L20.9 3.2c.9-.3 1.7.2.6.3Z"/>
                  </svg>
                </Link>

                {/* YouTube */}
                <Link
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="یوتیوب"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-red-500/50 hover:bg-red-600 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                </Link>

                {/* X (Twitter) */}
                <Link
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="توییتر"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-red-500/50 hover:bg-red-600 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.4 6.9L18.9 2Zm-1.1 18h1.7L7.2 3.9H5.4L17.8 20Z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/*------*/}


          <div>
            <div>
              <h3 className="mb-8 flex justify-center items-center  gap-2 text-base font-bold">
                <span className="h-5 w-1 rounded-full bg-red-600" />
                ژانرهای محبوب
              </h3>

              <ul
                  className="grid grid-cols-2 gap-x-5 justify-items-center text-sm text-gray-400"
                  style={{ rowGap: "8px" }}
              >
                {genres.map((genre) => (
                    <li key={genre}>
                      <Link
                          href={`/films?genre=${encodeURIComponent(genre)}`}
                          className="inline-block border p-2 rounded-full bg-gray-700 transition hover:text-red-500"
                      >
                        {genre}
                      </Link>
                    </li>
                ))}
              </ul>
            </div>
          </div>

          {/*--------*/}

          <div>

            <div>
              <h3 className="mb-6 flex items-center justify-center gap-2 text-base font-bold">
                <span className="h-5 w-1 rounded-full bg-red-600" />
                دسترسی سریع
              </h3>

              <ul className="space-y-4 text-center text-sm text-gray-400">
                <li>
                  <Link href="/" className="transition hover:text-red-500">
                    صفحه اصلی
                  </Link>
                </li>
                <li>
                  <Link href="/films" className="transition hover:text-red-500">
                    همه فیلم‌ها
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="transition hover:text-red-500">
                    پروفایل کاربری
                  </Link>
                </li>
                <li>
                  <Link href="/auth/login" className="transition hover:text-red-500">
                    ورود به حساب
                  </Link>
                </li>
                <li>
                  <Link href="/auth/register" className="transition hover:text-red-500">
                    ثبت نام
                  </Link>
                </li>
              </ul>
            </div>

          </div>

          {/*-------*/}

          <div>
            <div>
              <h3 className="mb-6 flex items-center justify-center gap-2 text-base font-bold">
                <span className="h-5 w-1 rounded-full bg-red-600"/>
                ارتباط با ما
              </h3>

              <ul className="space-y-5 text-center text-sm text-gray-400">
                <li>
                  <span className="mb-2 block text-xs text-gray-500">
                    ایمیل پشتیبانی
                  </span>

                  <a
                      href="mailto:info@movinama.com"
                      dir="ltr"
                      className="inline-block transition hover:text-red-500"
                  >
                    info@movinama.com
                  </a>
                </li>

                <li>
                  <Link href="/about" className="transition hover:text-red-500">
                    درباره موویناما
                  </Link>
                </li>

                <li>
                  <Link href="/contact" className="transition hover:text-red-500">
                    تماس با ما
                  </Link>
                </li>

                <li>
                  <Link href="/rules" className="transition hover:text-red-500">
                    قوانین و مقررات
                  </Link>
                </li>
              </ul>
            </div>
          </div>

        </div>


        <div
            style={{
              width: "100%",
              height: "1px",
              background: "linear-gradient(to right, #dc2626, #513b3b)",
              boxShadow: "0 0 8px 1px rgba(220, 38, 38, 0.35)",
              display: "block",
              position: "relative",
              zIndex: 10,
            }}
        />


        <div className="grid grid-cols-1 sm:grid-cols-3 items-center justify-items-center gap-5 p-4">

          {/* Copyright */}
          <div className="text-center">
              <p className="leading-6 text-gray-500">
                  © 2026 تمام حقوق برای{" "}
                  <span className="mx-1 font-bold text-red-500">
                        مووی نما
                    </span>
                  محفوظ است.
              </p>
          </div>

          {/* Made with love */}
          <div className="text-center">
            <p className=" text-gray-600">
              ساخته شده با
              <span className="mx-1 text-red-500">♥</span>
              برای علاقه‌مندان سینما
            </p>
          </div>

          {/* Back to top */}
          <div className="flex justify-center">
            <button
                onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                }
                className="flex items-center justify-center gap-2 text-lg text-gray-400 transition hover:text-red-500"
            >
              بازگشت به بالا
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-lg shadow-red-600/30 transition hover:bg-red-700">↑</span>
            </button>
          </div>

        </div>

        <div
            style={{
              width: "100%",
              height: "1px",
              background: "linear-gradient(to right, #dc2626, #513b3b)",
              boxShadow: "0 0 8px 1px rgba(220, 38, 38, 0.35)",
              position: "relative",
              zIndex: 10,
            }}
        />

        <div className="w-full" style={{height : 60, backgroundColor : "black"}}></div>
      </div>
  );
};

export default Footer;
