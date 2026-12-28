import type { ReactElement } from "react";

import {
    DashboardRounded,
    PersonAddAlt1Rounded,
    GroupsRounded,
    MovieCreationRounded,
    VideoLibraryRounded,
    AddPhotoAlternateRounded,
    ViewCarouselRounded,
    AddCircleOutlineRounded,
    CategoryRounded,
} from "@mui/icons-material";

export type DashboardTab = {
    id: string;
    label: string;
    icon: ReactElement;
    "aria-controls": string;
};

const createTabProps = (index: number) => ({
    id: `sidebar-tab-${index}`,
    "aria-controls": `tabpanel-${index}`,
});

export const dashboardTabs: DashboardTab[] = [
    {label: "صفحه اصلی", icon: <DashboardRounded />, ...createTabProps(0)},
    {label: "ایجاد کاربر", icon: <PersonAddAlt1Rounded />, ...createTabProps(1)},
    {label: "لیست کاربران", icon: <GroupsRounded />, ...createTabProps(2)},
    {label: "ایجاد فیلم", icon: <MovieCreationRounded />, ...createTabProps(3)},
    {label: "لیست فیلم‌ها", icon: <VideoLibraryRounded />, ...createTabProps(4)},
    {label: "ایجاد اسلایدر", icon: <AddPhotoAlternateRounded />, ...createTabProps(5)},
    {label: "لیست اسلایدرها", icon: <ViewCarouselRounded />, ...createTabProps(6)},
    {label: "ایجاد ژانر", icon: <AddCircleOutlineRounded />, ...createTabProps(7)},
    {label: "لیست ژانرها", icon: <CategoryRounded />, ...createTabProps(8)},
];
