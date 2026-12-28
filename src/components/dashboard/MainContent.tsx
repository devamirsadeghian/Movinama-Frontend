"use client";

import { useContext } from "react";
import { TabContext } from "@/context/TabContext";

import DashboardOverview from "@/features/dashboard/views/DashboardOverview";

import CreateUserView from "@/features/users/views/CreateUserView";
import UsersListView from "@/features/users/views/UsersListView";

import CreateMovieView from "@/features/movies/views/CreateMovieView";
import MoviesListView from "@/features/movies/views/MoviesListView";

import CreateSliderView from "@/features/sliders/views/CreateSliderView";
import SlidersListView from "@/features/sliders/views/SlidersListView";

import CreateGenreView from "@/features/genres/views/CreateGenreView";
import GenresListView from "@/features/genres/views/GenresListView";


const dashboardViews = [
    DashboardOverview,
    CreateUserView,
    UsersListView,
    CreateMovieView,
    MoviesListView,
    CreateSliderView,
    SlidersListView,
    CreateGenreView,
    GenresListView,
];

export default function MainContent() {
    const { pageNumber } = useContext(TabContext);

    const ActiveView = dashboardViews[pageNumber] ?? DashboardOverview;

    return (
        <div
            id={`tabpanel-${pageNumber}`}
            role="tabpanel"
            aria-labelledby={`sidebar-tab-${pageNumber}`}
            tabIndex={0}
            className="min-w-0 w-full outline-none"
        >
            <ActiveView />
        </div>
    );
}
