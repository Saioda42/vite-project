import React from "react";

function Home() {
const products = [
  {
    id: 1,
    name: "Nike Air Max 500",
    brand: "Nike",
    price: 899,
    originalPrice: 999,
    discount: 10,
    features: ["Premium Material", "Cushioned Sole", "Breathable"],
    isInStock: true,
    hasQuickDelivery: true,
    imageUrl: "https://dressmann.imgix.net/globalassets/productimages/72134817213482_900_f_m_mh_185_ms_m_t-shirt_solid_v-n___dressmann_4908.jpg",
  },
  {
    id: 2,
    name: "Nike Air Force 1",
    brand: "Nike",
    price: 1199,
    originalPrice: 1399,
    discount: 10,
    features: ["Classic Design", "Leather Upper", "Iconic Style"],
    isInStock: true,
    hasQuickDelivery: true,
    imageUrl: "https://dressmann.imgix.net/globalassets/productimages/72134817213482_900_f_m_mh_185_ms_m_t-shirt_solid_v-n___dressmann_4908.jpg",
  },
  {
    id: 3,
    name: "Nike Zoom Pegasus",
    brand: "Nike",
    price: 1299,
    originalPrice: 1499,
    discount: 10,
    features: ["Responsive Cushioning", "Engineered Mesh", "Dynamic Fit"],
    isInStock: true,
    hasQuickDelivery: true,
    imageUrl: "https://dressmann.imgix.net/globalassets/productimages/72134817213482_900_f_m_mh_185_ms_m_t-shirt_solid_v-n___dressmann_4908.jpg",
  },
  {
    id: 4,
    name: "Nike React Vision",
    brand: "Nike",
    price: 1099,
    originalPrice: 1299,
    discount: 10,
    features: ["React Foam", "Modern Design", "All-Day Comfort"],
    isInStock: true,
    hasQuickDelivery: true,
    imageUrl: "https://dressmann.imgix.net/globalassets/productimages/72134817213482_900_f_m_mh_185_ms_m_t-shirt_solid_v-n___dressmann_4908.jpg",
  },
  {
    id: 5,
    name: "Nike Air Max 270",
    brand: "Nike",
    price: 1399,
    originalPrice: 1599,
    discount: 10,
    features: ["Air Unit", "Knit Upper", "Lightweight"],
    isInStock: true,
    hasQuickDelivery: true,
    imageUrl: "https://dressmann.imgix.net/globalassets/productimages/72134817213482_900_f_m_mh_185_ms_m_t-shirt_solid_v-n___dressmann_4908.jpg",
  },
  {
    id: 6,
    name: "Nike Air Zoom",
    brand: "Nike",
    price: 1199,
    originalPrice: 1399,
    discount: 10,
    features: ["Zoom Air", "Durable Design", "Responsive"],
    isInStock: true,
    hasQuickDelivery: true,
    imageUrl: "https://dressmann.imgix.net/globalassets/productimages/72134817213482_900_f_m_mh_185_ms_m_t-shirt_solid_v-n___dressmann_4908.jpg",
  },
  {
    id: 7,
    name: "Nike Free Run",
    brand: "Nike",
    price: 999,
    originalPrice: 1199,
    discount: 10,
    features: ["Flexible Sole", "Minimalist Design", "Natural Motion"],
    isInStock: true,
    hasQuickDelivery: true,
    imageUrl: "https://dressmann.imgix.net/globalassets/productimages/72134817213482_900_f_m_mh_185_ms_m_t-shirt_solid_v-n___dressmann_4908.jpg",
  },
  {
    id: 8,
    name: "Nike Metcon",
    brand: "Nike",
    price: 1299,
    originalPrice: 1499,
    discount: 10,
    features: ["Stable Base", "Durable Construction", "Versatile"],
    isInStock: true,
    hasQuickDelivery: true,
    imageUrl: "https://dressmann.imgix.net/globalassets/productimages/72134817213482_900_f_m_mh_185_ms_m_t-shirt_solid_v-n___dressmann_4908.jpg",
  },
  {
    id: 9,
    name: "Nike Revolution",
    brand: "Nike",
    price: 899,
    originalPrice: 999,
    discount: 10,
    features: ["Lightweight", "Breathable Mesh", "Foam Cushioning"],
    isInStock: true,
    hasQuickDelivery: true,
    imageUrl: "https://dressmann.imgix.net/globalassets/productimages/72134817213482_900_f_m_mh_185_ms_m_t-shirt_solid_v-n___dressmann_4908.jpg",
  }
];

  return (
    <div className="container mx-auto">
      <div className="flex flex-col h-screen">
        <div className="border-b border-gray-300">
          <header className="container flex items-center h-20 mx-auto">
            <img
              src="https://www.utvecklarakademin.se/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fshort_logo_transparent.0790d1fb.png&w=96&q=75"
              alt=""
              className="h-14"
            />
            <div className="flex items-center ml-auto">
              <ul className="flex justify-around w-50">
                <a className="hover:underline hover:text-gray-500" href="/">
                  <li>Home</li>
                </a>
                <a className="hover:underline hover:text-gray-500" href="/contact">
                  <li>Contact</li>
                </a>
                <a className="hover:underline hover:text-gray-500" href="/about">
                  <li>About</li>
                </a>
              </ul>
              <button className="ml-4 flex items-center justify-center px-5 py-1.5 font-medium text-white bg-linear-to-r/srgb from-indigo-500 to-indigo-300 rounded-lg">
                Login
              </button>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="md:hidden"
              >
                <path
                  d="M3 6h18M3 12h18M3 18h18"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  fill="none"
                />
              </svg>
            </div>
          </header>
        </div>
        <section className="flex-1">
          <div className="container mx-auto">
            <h1 className="mt-10 text-6xl font-bold">UA Products</h1>
            <hr className="my-10 text-gray-300" />
            <div className="grid grid-cols-1 gap-10 px-4 my-20 md:px-2 md:grid-cols-3 lg:grid-cols-4">
              <div className="relative z-20 shadow group">
                <div className="absolute p-1 text-sm font-bold text-red-900 bg-red-200 rounded-xl top-4 left-4">
                  - 10%
                </div>
                <div className="object-cover overflow-hidden bg-gray-100 rounded-t-lg aspect-square">
                  <img
                    src="https://dressmann.imgix.net/globalassets/productimages/72134817213482_900_f_m_mh_185_ms_m_t-shirt_solid_v-n___dressmann_4908.jpg"
                    alt="Product image"
                    className="object-cover w-full h-full transition-all"
                  />
                </div>
                <div className="px-2 py-4">
                  <p className="text-sm text-gray-500">Nike</p>
                  <h3 className="font-medium">Nike Air Max 500</h3>
                  <div className="flex items-end">
                    <p className="text-xl font-bold">899 kr</p>
                    <p className="ml-4 text-gray-400 line-through">999 kr</p>
                  </div>

                  <div className="flex items-center pt-2 border-t border-gray-100">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-600">
                      <path
                        fill="currentColor"
                        d="M2.231 8.25h2.282a.75.75 0 0 0 0-1.5H2.231a.75.75 0 0 0 0 1.5m7.519-1.5A.75.75 0 0 0 9 7.5v1.29l-1.32-.33a.75.75 0 0 0-.363 1.456l1.154.288-1.01 1.347a.75.75 0 1 0 1.2.9L9.75 11l1.087 1.45a.749.749 0 1 0 1.2-.9l-1.01-1.346 1.155-.288a.75.75 0 0 0-.364-1.456l-1.318.33V7.5a.75.75 0 0 0-.75-.75m-5.253 4.5a.75.75 0 0 0 0-1.5H.753a.75.75 0 0 0 0 1.5zm.016 3.001a.75.75 0 0 0 0-1.5H2.211a.75.75 0 0 0 0 1.5z"
                      />
                      <path
                        fill="currentColor"
                        d="m23.81 11.501-3.367-3.738a.75.75 0 0 0-.558-.248h-3.378V4.497a.75.75 0 0 0-.75-.75H3.712a.75.75 0 0 0 0 1.5l11.299-.004.002 10.513-4.953.004c-.518-.897-1.477-1.508-2.588-1.508s-2.07.61-2.588 1.508H3.712a.75.75 0 1 0 0 1.5h.761a2.999 2.999 0 0 0 5.998 0h5.276l.76.003a2.999 2.999 0 0 0 5.996 0h.75a.75.75 0 0 0 .75-.75v-4.51a.75.75 0 0 0-.193-.502m-16.338 7.25a1.5 1.5 0 1 1 0-2.999 1.5 1.5 0 0 1 0 2.999m12.033 0a1.5 1.5 0 1 1 0-2.999 1.5 1.5 0 0 1 0 2.999m2.997-2.988h-.408c-.518-.899-1.477-1.511-2.59-1.511s-2.07.612-2.589 1.511h-.403l-.003-6.748h3.042l2.951 3.278z"
                      />
                    </svg>
                    <span className="ml-2 text-xs text-gray-600">
                      Snabbleverans
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <footer className="bg-white border-t border-gray-300 h-[300px] flex items-center">
          <div className="grid w-full grid-cols-4 px-10 place-items-center">
            <ul>
              <li>Hem</li>
              <li>Contact</li>
              <li>About</li>
              <li>Login</li>
            </ul>
            <ul>
              <li>Hem</li>
              <li>Contact</li>
              <li>About</li>
              <li>Login</li>
            </ul>
            <ul>
              <li>Hem</li>
              <li>Contact</li>
              <li>About</li>
              <li>Login</li>
            </ul>
            <ul>
              <li>Hem</li>
              <li>Contact</li>
              <li>About</li>
              <li>Login</li>
            </ul>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Home;
