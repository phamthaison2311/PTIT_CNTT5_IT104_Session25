import Home from "../pages/Ex1&2_SS25/Home";
import Contact from "../pages/Ex1&2_SS25/Contact";
import About from "../pages/Ex1&2_SS25/About";
import Login from "../pages/Ex3_SS25/Login";
import Register from "../pages/Ex4_SS25/Register";
import Product from "../pages/Ex6_SS25/Product";
import Detail from "../pages/Ex6_SS25/Detail";
import Note404 from "../pages/Ex5_SS25/Note404";


const routers = [
    {path: '/', element: <Home></Home>},
    {path: '/about', element: <About></About>},
    {path: '/contact', element: <Contact></Contact>},
    {path: '/login', element: <Login></Login>},
    {path: '/register', element: <Register></Register>},
    {path: '/product', element: <Product></Product>},
    {path: '/detail', element: <Detail></Detail>},
    {path: '*', element: <Note404></Note404>}
]

export default routers;