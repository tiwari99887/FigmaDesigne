import React from "react";
import backgroundImage from "./assets/backgroundImage.png"; 
import f1 from "./assets/f1.png";
import f2 from "./assets/f2.png";
import f3 from "./assets/f3.png"; 
import f4 from "./assets/f4.png";
import f5 from "./assets/f5.png";
import f6 from "./assets/f6.png";
import Landmark from "./assets/Landmark.png";
import UACN from "./assets/UACN.png";
import Mixta from "./assets/Mixta.png";
const developers = [
  {
    name: "Landmark Africa Group",
    logo: Landmark, 
    estd: 1997,
    projects: 11,
    description:
      "Nigeria's top developers with luxury residential and best in hincommercial estates. Known for developments Pinnock Beach Estate in Lekki.",
    estates: [
      {
        name: "Pinnock Beach Estate",
        location: "Ajah, Lekki, Lagos, Nigeria",
        price: "₦ 21M - ₦ 85M",
        image: f2,
      },
      {
        name: "Metro Gardens",
        location: "Ajah, Lekki, Lagos, Nigeria",
        price: "₦ 21M - ₦ 85M",
        image: f3, // Update with actual image name
      },
    ],
  },
  {
    name: "UACN Property Development",
    logo: UACN,
    estd: 1990,
    projects: "30+",
    description:
      "Leading property development company with extensive experience in residential and commercial projects.",
    estates: [
      {
        name: "Landmark Village",
        location: "Ajah, Lekki, Lagos, Nigeria",
        price: "₦ 25M - ₦ 90M",
        image: f4,
      },
      {
        name: "Beach Estate",
        location: "Ajah, Lekki, Lagos, Nigeria",
        price: "₦ 30M - ₦ 100M",
        image: f1,
      },
    ],
  },
  {
    name: "Mixta Africa",
    logo: Mixta,
    estd: 1997,
    projects: "9+",
    description:
      "Innovative developers focusing on modern residential estates with premium amenities.",
    estates: [
      {
        name: "Pinnock Beach Estate",
        location: "Ajah, Lekki, Lagos, Nigeria",
        price: "₦ 20M - ₦ 80M",
        image: f5,
      },
      {
        name: "Metro Gardens",
        location: "Ajah, Lekki, Lagos, Nigeria",
        price: "₦ 22M - ₦ 85M",
        image: f6,
      },
    ],
  },
];

const DeveloperCard = ({ developer }) => (
  <div className="bg-gray-900 bg-opacity-80 rounded-xl p-4 w-full max-w-[400px] flex flex-col shadow-2xl mx-2">
    {/* Header: Logo, Name, Estd, Projects */}
    <div className="flex items-center gap-4 mb-2">
      <img src={developer.logo} alt={developer.name} className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg border border-white bg-white object-contain" />
      <div className="flex flex-col">
        <h3 className="text-lg sm:text-xl font-semibold text-white mb-1">{developer.name}</h3>
        <div className="text-xs text-gray-300 flex gap-4">
          <span>Estd: <span className="font-bold text-white">{developer.estd}</span></span>
          <span>Projects: <span className="font-bold text-white">{developer.projects}</span></span>
        </div>
      </div>
    </div>
    {/* Description */}
    <p className="text-sm text-gray-200 mb-2">{developer.description}</p>
    {/* Estate Tabs */}
    <div className="flex gap-2 sm:gap-4 mb-2 border-b border-gray-700 overflow-x-auto">
      {developer.estates.map((estate, idx) => (
        <span
          key={idx}
          className="text-xs sm:text-sm text-white pb-2 font-medium relative whitespace-nowrap"
        >
          {estate.name}
          <span className="absolute left-0 right-0 bottom-0 h-1 bg-green-400 rounded-full" style={{display: idx === 0 ? 'block' : 'none'}}></span>
        </span>
      ))}
    </div>
    {/* Estate Cards */}
    <div className="flex flex-col sm:flex-row gap-4 mt-2">
      {developer.estates.map((estate, idx) => (
        <div key={idx} className="bg-gray-800 rounded-xl overflow-hidden w-full sm:w-44 flex flex-col shadow-lg">
          <div className="relative">
            <img src={estate.image} alt={estate.name} className="w-full h-32 object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent px-2 py-2">
              <div className="text-xs text-white font-semibold">{estate.name}</div>
              <div className="text-[10px] sm:text-[11px] text-gray-300">{estate.location}</div>
              <div className="text-xs text-green-300 font-bold mt-1">Price: {estate.price}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const FeaturedDevelopers = () => (
  <div
    className="min-h-screen w-full bg-cover bg-center flex items-center justify-center px-2 py-8"
    style={{ backgroundImage: `url(${backgroundImage})` }}
  >
    <div className="bg-black bg-opacity-60 rounded-2xl p-4 sm:p-6 w-full max-w-6xl mx-auto flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Featured <span className="text-green-400">Developers</span> in Lagos
          </h1>
          <p className="text-gray-300 mt-2 text-sm md:text-base">
            Prominent real-estate builders you can trust.
          </p>
        </div>
        <div className="flex justify-end md:block">
          <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-full flex items-center gap-2 mt-4 md:mt-0 text-sm sm:text-base">
            View All <span className="material-icons text-sm sm:text-base"></span>
          </button>
        </div>
      </div>
      <div className="flex flex-row gap-4 justify-start items-stretch mt-4 overflow-x-auto py-4 pl-4 sm:pl-0 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        {developers.map((dev, idx) => (
          <div className={idx === 0 ? 'ml-0' : ''}>
            <DeveloperCard developer={dev} key={idx} />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default FeaturedDevelopers;
