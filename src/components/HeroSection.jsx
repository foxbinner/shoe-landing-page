const HeroSection = () => {
  return (
    <div class="px-4 py-8">
      <div class="grid lg:grid-cols-2 gap-12 lg:max-w-6xl max-w-2xl mx-auto items-center">
        <div class="text-left">
          <h2 class="text-slate-900 text-5xl font-bold mb-4 leading-14">
            LOVE THE WAY
            <br />
            YOU WALK
          </h2>
          <p class="mb-5 text-[15px] text-slate-600 leading-relaxed max-w-xs;">
            Step into excellence. We believe that premium quality shouldn't just
            be a luxury. It should be your everyday standard. Elevate your
            movement with footwear engineered for ultimate comfort and timeless
            style.
          </p>

          <div class="flex items-center gap-4 flex-wrap">
            <button
              type="button"
              class="px-6 py-2.5 rounded-lg cursor-pointer text-white text-sm tracking-wider font-medium border-0 outline-0 bg-purple-700 hover:bg-purple-800"
            >
              Buy Now
            </button>
            <button
              type="button"
              class="px-6 py-2.5 rounded-md cursor-pointer text-slate-900 text-sm tracking-wider font-medium border border-gray-400 outline-0 bg-transparent hover:bg-gray-50"
            >
              Explore
            </button>
          </div>
          <div>
            <p class="mt-8 text-sm text-slate-500">Also available on:</p>
            <div class="flex items-center gap-4 mt-2">
              <a href="javascript:void(0)">
                <img
                  src="../public/images/amzn.svg"
                  alt="app store"
                  class="w-12"
                />
              </a>
              <a href="javascript:void(0)">
                <img
                  src="../public/images/ebay.svg"
                  alt="play store"
                  class="w-12"
                />
              </a>
            </div>
          </div>
        </div>
        <div class="mt-8">
          <img
            src="../public/images/hero-image.png"
            alt="hero Image"
            class="rounded-lg object-contain w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
