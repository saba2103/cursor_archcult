const img = "http://localhost:3845/assets/f4c903e5c182386090a71254cd7fcdbcb9c5a143.svg";
const img1 = "http://localhost:3845/assets/dab3ae72d15fcb13647d1584dc0d6d31e43640ad.svg";
const img2 = "http://localhost:3845/assets/77b6f98323e2cec126f363626a01643b2dd22a62.svg";
const img3 = "http://localhost:3845/assets/2be33b3d1183f5e7e667d9401abb68127b2b4508.svg";

export default function Hero() {
  return (
    <div className="bg-[#0a0a0a] relative w-full h-screen overflow-hidden" data-name="Hero" data-node-id="957:73977">
      {/* Background Elements */}
      <div className="absolute h-[577.87px] left-[-1px] overflow-clip top-0 w-[1027.325px]" data-name="BG" data-node-id="I957:73977;957:73996">
        <div className="absolute flex h-[812.569px] items-center justify-center left-[-319.48px] top-[-308.75px] w-[863px]">
          <div className="flex-none rotate-[306.202deg]">
            <div className="h-[716.03px] relative w-[482.884px]" data-name="Big Light" data-node-id="I957:73977;957:73996;672:5399">
              <div className="absolute inset-[-5.11%_-5.69%_-4.93%_-5.65%]">
                <img alt="" className="block max-w-none w-full h-full" src={img} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[1025.433px] items-center justify-center left-[-539.1px] top-[-506.92px] w-[1239.026px]">
          <div className="flex-none rotate-[180deg] scale-y-[-100%]">
            <div className="h-[1025.433px] relative w-[1239.026px]" data-name="Spotlight" data-node-id="I957:73977;957:73996;672:5400">
              <div className="absolute inset-[-8.56%_-7.08%_-7.71%_-5.41%]">
                <img alt="" className="block max-w-none w-full h-full" src={img1} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-5.01%_73.4%_52.49%_-2.51%] items-center justify-center">
          <div className="flex-none h-[243.999px] rotate-[47.632deg] w-[339.036px]">
            <div className="relative w-full h-full" data-name="Particles" data-node-id="I957:73977;957:73996;672:5404">
              <img alt="" className="block max-w-none w-full h-full" src={img2} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="absolute flex flex-col h-[790px] items-center justify-between left-[192px] pb-[64px] pt-[120px] px-0 top-1/2 -translate-y-1/2 w-[896px]" data-node-id="I957:73977;968:146302">
        <div className="flex flex-col gap-[32px] items-center relative w-full" data-node-id="I957:73977;957:80378">
          <div className="flex flex-col gap-[16px] items-center relative w-full" data-node-id="I957:73977;968:126490">
            {/* Coming Soon Badge */}
            <div className="border border-solid border-white flex gap-[10px] items-center justify-center overflow-clip pl-[12px] pr-[20px] py-[8px] relative rounded-[40px]" data-name="Chip" data-node-id="I957:73977;968:89070" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 318 40\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'0.11999999731779099\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(-1.2932e-13 4 -15.9 5.1245e-12 159 -5.1239e-11)\\'><stop stop-color=\\'rgba(255,255,255,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(255,255,255,0)\\' offset=\\'1\\'/></radialGradient></defs></svg>'), linear-gradient(90deg, rgba(255, 255, 255, 0.01) 0%, rgba(255, 255, 255, 0.01) 100%), linear-gradient(90deg, rgba(8, 8, 8, 0.6) 0%, rgba(8, 8, 8, 0.6) 100%)" }}>
              <div className="flex h-[24px] items-center px-[10px] py-[4px] relative rounded-[30px]" data-node-id="I957:73977;968:89072" style={{ backgroundImage: "linear-gradient(rgba(244, 89, 25, 0) 0%, rgb(127, 37, 0) 100%), linear-gradient(90deg, rgb(221, 110, 64) 0%, rgb(221, 110, 64) 100%)" }}>
                <p className="bg-clip-text font-semibold leading-[normal] relative text-[10px] text-nowrap text-white" data-node-id="I957:73977;968:89073" style={{ WebkitTextFillColor: "transparent", backgroundImage: "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%), linear-gradient(rgb(8, 8, 8) 0%, rgba(8, 8, 8, 0.3) 100%)", textShadow: "0px 0px 4px rgba(255,255,255,0.35)" }}>
                  Coming Soon
                </p>
              </div>
              <div className="flex gap-[4px] items-center relative" data-node-id="I957:73977;968:89074">
                <p className="font-semibold leading-[1.5] relative text-[12px] text-nowrap text-white" data-node-id="I957:73977;968:89076">
                  Launching for NIT Trichy Soon
                </p>
              </div>
            </div>

            {/* Main Heading */}
            <div className="flex flex-col font-semibold gap-[8px] items-start leading-[normal] relative text-[64px] text-center w-full" data-node-id="I957:73977;958:77149">
              <p className="bg-clip-text relative w-full" data-node-id="I957:73977;957:78781" style={{ WebkitTextFillColor: "transparent", backgroundImage: "linear-gradient(to bottom, #ffffff 30.937%, rgba(255,255,255,0.6) 129.74%)", WebkitBackgroundClip: "text" }}>{`Your Fest. `}</p>
              <p className="bg-clip-text relative w-full" data-node-id="I957:73977;968:100434" style={{ WebkitTextFillColor: "transparent", backgroundImage: "linear-gradient(to bottom, #ffffff 30.937%, rgba(255,255,255,0.6) 129.74%)", WebkitBackgroundClip: "text" }}>
                Perfectly Planned.
              </p>
            </div>

            {/* Description */}
            <div className="font-normal leading-[1.6] opacity-60 relative text-[16px] text-center text-white" data-node-id="I957:73977;958:77144">
              <p className="mb-0">EVENTT is the all-in-one platform built for college fest organizers,</p>
              <p>to manage every detail, deadline, and department, all in one place.</p>
            </div>
          </div>

          {/* Email Input Section */}
          <div className="flex flex-col gap-[16px] items-center relative w-full" data-node-id="I957:73977;995:95002">
            <div className="bg-[#0f0f0f] border border-[#333] border-solid flex items-center justify-between pl-[24px] pr-[12px] py-[12px] relative rounded-[20px] shadow-[0px_4px_80px_0px_rgba(221,110,64,0.25)] w-[500px]" data-node-id="I957:73977;968:121569">
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="bg-transparent border-none outline-none font-normal leading-[32px] text-[16px] text-white placeholder:text-white placeholder:opacity-60 flex-1 opacity-60"
                data-node-id="I957:73977;968:123194"
              />
              <button className="bg-gradient-to-b flex from-[#f45919] items-center justify-center px-[20px] py-[16px] relative rounded-[12px] to-[#7f2500] hover:opacity-90 transition-opacity cursor-pointer" data-name="Button" data-node-id="I957:73977;968:119944">
                <div className="flex flex-col font-bold justify-center leading-[0] relative text-[16px] text-center text-nowrap text-white" data-node-id="I957:73977;968:119944;957:73952">
                  <p className="leading-[1.35]">Join the Waitlist</p>
                </div>
              </button>
            </div>
            <p className="font-normal leading-[1.5] opacity-60 relative text-[14px] text-center text-white" data-node-id="I957:73977;995:88513">
              Be the first to get access for your upcoming college fest.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-[8px] items-center relative" data-node-id="I957:73977;968:137922">
          <div className="h-[32px] relative w-[76px]" data-node-id="I957:73977;968:137923">
            <img alt="" className="block max-w-none w-full h-full" src={img3} />
          </div>
          <div className="flex flex-col font-normal justify-center leading-[0] relative text-[#999] text-[14px] text-center text-nowrap" data-node-id="I957:73977;968:137927">
            <p className="leading-[1.5]">100+ colleges interested</p>
          </div>
        </div>
      </div>
    </div>
  );
}

