// هوک‌های تایپ‌شده Redux

// با این کار دیگر لازم نیست در هر کامپوننت نوع dispatch و selector را جداگانه مشخص کنیم.

import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export const useAppSelector = useSelector.withTypes<RootState>();


