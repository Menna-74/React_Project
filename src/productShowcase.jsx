import "./App.css";
export default function Products(){
    return(
        <section className="bg-[#c9c8c8] w-1/2 h-full">

            <div className="flex flex-col items-center p-[30px] gap-[100px]">
                <div><img src="shoes1.png" alt="shoes" className="w-[300px]"/></div>
                <div className="flex gap-4">
                   <a><img src="shoes1.1.jpg" alt="shoes" className="w-[100px] rounded-2xl border-2 border-amber-600 hover:opacity-80 hover:cursor-pointer"/></a>
                   <a><img src="shoes2.2.jpg" alt="shoes" className="w-[100px] rounded-2xl border-2 border-black hover:border-2 hover:border-amber-600 hover:opacity-80 hover:cursor-pointer"/></a> 
                   <a><img src="shoes3.3.jpg" alt="shoes" className="w-[100px] rounded-2xl border-2 border-black hover:border-2 hover:border-amber-600 hover:opacity-80 hover:cursor-pointer"/></a> 
                </div>
            </div>
        </section>
    );
}