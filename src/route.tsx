import { createBrowserRouter } from "react-router";
import Landing from "./pages/lading";
import LastFmLogin from "./pages/lastfmlogin";
import MyCity from "./pages/mycity";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Landing />
    },
    {
        path: '/lastfmlogin',
        element: <LastFmLogin />
    },
    {
        path:'/mycity',
        element: <MyCity/>
    }
])