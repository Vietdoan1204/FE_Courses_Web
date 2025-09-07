import Demolayout from "../components/Layout/Demolayout";
import Home from "../pages/Home";
import News from "../pages/News";
import UpLoad from "../pages/Upload";
import Search from "../pages/Search";

const publicRoutes = [
    { path: '/', component: Home },
    { path: '/news', component: News },
    { path: '/upload', component: UpLoad, layout: Demolayout },
    { path: '/search', component: Search, layout: null },
    // { path: '/demo', component: UpLoad, layout: Demolayout },
];

const privateRoutes = [

];

export { publicRoutes, privateRoutes };