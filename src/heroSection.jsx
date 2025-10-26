import "./App.css";
export default function HeroSection(){
    return(
        <section className="w-1/2 pl-20 pt-[50px]">
				<div className="flex flex-col gap-6">

					<p className="text-[#fa6207] text-sm">Our Summer Collections</p>

					<p className="text-6xl font-extrabold inline-block">The New Arrival <span className="text-[#fa6207]"><br/>Nike</span> Shoes</p>

					<p>Discover stylish Nike arrivals, quality<br /> comfort, and innovation for your active life.</p>

					<div className="flex gap-0.5 bg-[#fa6207] rounded-3xl p-2 my-2 w-[155px] items-center justify-around hover:opacity-90 cursor-pointer">
                        <a href="" className="text-white">Shop Now</a>
                        <img src="arrow.jpg" alt="" className="w-[30px] h-auto rounded-full" />
                    </div>

					<div className="flex gap-10 items-center">
						<div className="flex flex-col items-center">
							<h5 className="text-4xl font-bold">1k+</h5>
							<p>Brands</p>
						</div>
						<div className="flex flex-col items-center">
							<h5 className="text-4xl font-bold">500+</h5>
							<p>Shops</p>
						</div>
						<div className="flex flex-col items-center">
							<h5 className="text-4xl font-bold">250k+</h5>
							<p>Customers</p>
						</div>
					</div>
				</div>
		</section>
    );
}