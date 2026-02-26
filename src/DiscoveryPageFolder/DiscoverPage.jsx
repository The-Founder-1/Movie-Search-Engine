import { useState } from "react";
import InputBar from "./InputBar";
import CategoryNavBar from "./CategoryNavBar";
import MovieCategorySpace from "./MovieCategorySpace";
import Navbar from "../HomePageFolder/Navbar";

export default function DiscoverPage()
{
    return (
        <>
        <InputBar />
        <CategoryNavBar />
        <MovieCategorySpace />
        {/* <Navbar /> */}
        </>
    )
}