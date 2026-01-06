import { useEffect } from "react";

const Navigation = () => {
  useEffect(() => {
    var toggleOpen = document.getElementById("toggleOpen");
    var toggleClose = document.getElementById("toggleClose");
    var collapseMenu = document.getElementById("collapseMenu");

    function handleClick() {
      if (!collapseMenu) return;
      if (collapseMenu.style.display === "block") {
        collapseMenu.style.display = "none";
      } else {
        collapseMenu.style.display = "block";
      }
    }

    if (toggleOpen) toggleOpen.addEventListener("click", handleClick);
    if (toggleClose) toggleClose.addEventListener("click", handleClick);

    // for mega menu
    const toggleMegaMenu = document.getElementById("toggle-mega-menu");
    const megaMenu = document.getElementById("mega-menu");

    function handleMegaToggle(e) {
      e.stopPropagation();
      if (!megaMenu || !toggleMegaMenu) return;
      megaMenu.classList.toggle("hidden");
      toggleMegaMenu.classList.toggle("text-blue-600");
      toggleMegaMenu.classList.toggle("text-slate-600");
    }

    if (toggleMegaMenu)
      toggleMegaMenu.addEventListener("click", handleMegaToggle);

    // Close on outside click
    function handleDocClick(e) {
      if (!megaMenu || !toggleMegaMenu) return;
      const isClickInsideMenu = megaMenu.contains(e.target);
      const isClickOnButton = toggleMegaMenu.contains(e.target);

      if (!isClickInsideMenu && !isClickOnButton) {
        megaMenu.classList.add("hidden");
        toggleMegaMenu.classList.remove("text-blue-600");
        toggleMegaMenu.classList.add("text-slate-600");
      }
    }

    document.addEventListener("click", handleDocClick);

    return () => {
      if (toggleOpen) toggleOpen.removeEventListener("click", handleClick);
      if (toggleClose) toggleClose.removeEventListener("click", handleClick);
      if (toggleMegaMenu)
        toggleMegaMenu.removeEventListener("click", handleMegaToggle);
      document.removeEventListener("click", handleDocClick);
    };
  }, []);

  return (
    <header class="flex bg-white border-b border-gray-300 py-3 sm:px-6 px-4 min-h-[64px] tracking-wide relative z-50">
      <div class="flex max-w-screen-xl mx-auto w-full">
        <div class="flex flex-wrap items-center lg:gap-y-2 gap-4 w-full">
          <a href="javascript:void(0)" class="max-sm:hidden">
            <img src="../public/images/nike-logo.png" alt="logo" class="w-28" />
          </a>
          <a href="javascript:void(0)" class="hidden max-sm:block">
            <img src="../public/images/nike-logo.png" alt="logo" class="w-10" />
          </a>

          <div
            id="collapseMenu"
            class="lg:ml-6 max-lg:hidden lg:!block max-lg:before:fixed max-lg:before:bg-black max-lg:before:opacity-50 max-lg:before:inset-0 max-lg:before:z-50"
          >
            <button
              id="toggleClose"
              class="lg:hidden fixed top-2 right-4 z-[100] rounded-full bg-white w-9 h-9 flex items-center justify-center border border-gray-200 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-3.5 h-3.5 fill-black"
                viewBox="0 0 320.591 320.591"
              >
                <path
                  d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z"
                  data-original="#000000"
                ></path>
                <path
                  d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z"
                  data-original="#000000"
                ></path>
              </svg>
            </button>

            <ul class="lg:flex lg:gap-x-3 max-lg:space-y-3 max-lg:fixed max-lg:bg-white max-lg:w-1/2 max-lg:min-w-[300px] max-lg:top-0 max-lg:left-0 max-lg:p-6 max-lg:h-full max-lg:shadow-md max-lg:overflow-auto z-50">
              <li class="mb-6 hidden max-lg:block">
                <div class="flex items-center justify-between gap-4">
                  <a href="javascript:void(0)">
                    <img
                      src="../public/images/nike-logo.png"
                      alt="logo"
                      class="w-36"
                    />
                  </a>
                </div>
              </li>
              <li class="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3 relative">
                <a
                  id="toggle-mega-menu"
                  href="javascript:void(0)"
                  class="text-slate-600 hover:text-blue-600 text-[15px] block font-medium"
                >
                  Products
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-[14px] h-[14px] fill-current ml-2 inline-block"
                    viewBox="0 0 32 32"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M.851 8.698a2.055 2.055 0 0 1 2.905 0l12.247 12.245L28.251 8.695a2.055 2.055 0 0 1 2.905 2.907l-13.7 13.7a2.055 2.055 0 0 1-2.905 0l-13.7-13.7a2.055 2.055 0 0 1 0-2.907z"
                      clip-rule="evenodd"
                      data-original="#000000"
                    />
                  </svg>
                </a>

                <div
                  id="mega-menu"
                  class="hidden lg:w-[768px] w-full absolute shadow-lg bg-white px-6 py-8 top-12 left-0 z-50"
                >
                  <div class="columns-1 lg:columns-3 gap-x-8 space-y-8 w-full">
                    <div class="break-inside-avoid">
                      <h6 class="text-blue-600 text-base font-semibold mb-4">
                        About Institute
                      </h6>
                      <ul class="space-y-2">
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Mission & Vision
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Founding History
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Regulatory Framework
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div class="break-inside-avoid">
                      <h6 class="text-blue-600 text-base font-semibold mb-4">
                        Governance
                      </h6>
                      <ul class="space-y-2">
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Board of Trustees
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Advisory Council
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Executive Panel
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Finance Committee
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div class="break-inside-avoid">
                      <h6 class="text-blue-600 text-base font-semibold mb-4">
                        Research & Development
                      </h6>
                      <ul class="space-y-2">
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Innovation Labs
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Research Grants
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Scholarly Publications
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Policy Papers
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Innovation Awards
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Collaborative Projects
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div class="break-inside-avoid">
                      <h6 class="text-blue-600 text-base font-semibold mb-4">
                        Training & Development
                      </h6>
                      <ul class="space-y-2">
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Faculty Training
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Leadership Programs
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Skill Development
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            e-Learning Modules
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Internship Opportunities
                          </a>
                        </li>
                        <li>
                          <a
                            href="javascript:void(0)"
                            class="text-slate-600 hover:text-blue-600 text-sm"
                          >
                            Workshop Calendar
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
              <li class="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3">
                <a
                  href="javascript:void(0)"
                  class="text-slate-600 hover:text-blue-600 text-[15px] block font-medium"
                >
                  Skincare
                </a>
              </li>
              <li class="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3">
                <a
                  href="javascript:void(0)"
                  class="text-slate-600 hover:text-blue-600 text-[15px] block font-medium"
                >
                  Offers
                </a>
              </li>
              <li class="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3">
                <a
                  href="javascript:void(0)"
                  class="text-slate-600 hover:text-blue-600 text-[15px] block font-medium"
                >
                  Women
                </a>
              </li>
              <li class="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3">
                <a
                  href="javascript:void(0)"
                  class="text-slate-600 hover:text-blue-600 text-[15px] block font-medium"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div class="flex items-center gap-x-4 ml-auto">
            <button class="px-5 py-2.5 text-sm font-medium rounded-md text-white bg-purple-700 hover:bg-purple-800 cursor-pointer">
              Login
            </button>

            <button id="toggleOpen" class="lg:hidden cursor-pointer">
              <svg
                class="w-7 h-7"
                fill="#333"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
