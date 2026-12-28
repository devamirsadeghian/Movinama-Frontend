"use client";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ToastProvider() {
    return (
        <ToastContainer
            position="top-right"
            autoClose={4500}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={true}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
        />
    );
}

// toast.success("ورود با موفقیت انجام شد");
// toast.error("نام کاربری یا رمز عبور اشتباه است");
// toast.warning("لطفاً ابتدا وارد حساب کاربری خود شوید");