import "./App.css";
export default function Nav(){
    return(
        <nav className="flex justify-between items-center px-[70px] py-2.5 bg-[linear-gradient(to_right,#ffffff_0%,#ffffff_50%,#c9c8c8_50%,#c9c8c8_100%)]">
            <a href="#">
                <div className="flex gap-4 p-1.5">
                    <img src="nikeLogo.png" alt="logo" className="w-[45px] h-auto"/>
                    <div className="text-[#fa6207]">Nike</div>
                </div>
            </a>
            <div className="flex gap-[50px]">
                <li className="list-none p-0.5 py-2 h-[42px] hover:opacity-70 cursor-pointer hover:border-b-2 hover:border-b-amber-600">Home</li>
                <li className="list-none p-0.5 py-2 h-[42px] hover:opacity-70 cursor-pointer hover:border-b-2 hover:border-b-amber-600">About Us</li>
                <li className="list-none p-0.5 py-2 h-[42px] hover:opacity-70 cursor-pointer hover:border-b-2 hover:border-b-amber-600">Products</li>
                <li className="list-none p-0.5 py-2 h-[42px] hover:opacity-70 cursor-pointer hover:border-b-2 hover:border-b-amber-600">Contact Us</li>
            </div>
		</nav>
    );
}