// import "../../../index.css";
// import JobsList from "../../components/JobList";

// import React, { useState } from "react";

// import JobSiteLoader from '../../../JobSiteLoader';

 




// const companies = [
//   { name: 'Facebook', color: 'bg-blue-600', icon: 'f' },
//   { name: 'Twitter', color: 'bg-sky-400', icon: '🐦' },
//   { name: 'Webflow', color: 'bg-blue-600', icon: 'W' },
//   { name: 'YouTube', color: 'bg-red-600', icon: '▶' },
//   { name: 'Messenger', color: 'bg-gradient-to-br from-purple-500 to-blue-500', icon: '💬' },
//   { name: 'Discord', color: 'bg-indigo-600', icon: '🎮', selected: true },
//   { name: 'Whatsapp', color: 'bg-green-500', icon: '💬' },
//   { name: 'Pinterest', color: 'bg-red-600', icon: 'P' }
// ];




// import {
//   Layers,
//   Cloud,
//   Rocket,
//   Building2,
//   Search,
//   MapPin,
//   BarChart3,
//   ArrowUpRight

// } from "lucide-react";

// const Home = () => {
//   const [searchQuery, setSearchQuery] = useState("");
// const [jobLevel, setJobLevel] = useState("");
// const [department, setDepartment] = useState("");
// const [location, setLocation] = useState("");


// useEffect(() => {
//     // Имитация загрузки данных (3 секунды)
//     setTimeout(() => {
//       setLoading(false);
//     }, 3000);
//   }, []);
  
// if (loading) {
//     return <JobSiteLoader />;
//   }
//   return (
    
//     <>
       
//       <div
  
//         className="relative  w-full pt-16 pb-24 bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('https://img.freepik.com/premium-vector/blurred-color-gradient-background-abstract-blue-purple-white-grain-gradation-texture-vector-soft-blue-white-noise-texture-blur-abstract-background_25346-5297.jpg?w=360')",
//         }}
//       >
//         <div className="max-w-7xl mt-[60px] mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="relative grid lg:grid-cols-2 gap-12 items-center">
         
//             <div>
//               <div className="inline-block mb-4">
//                 <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
//                   BEST TECH JOBS
//                 </span>
//               </div>

//               <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
//                 Find your perfect job
//                 <br />
//                 in the tech industry
//               </h1>

//               <p className="text-lg text-gray-600 mb-8 max-w-xl">
//                 Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
//                 eiusmod tempor incididunt ut labore et dolore.
//               </p>

//               {/* Tags */}
//               <div className="flex flex-wrap gap-4 mb-12">
//                 <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
//                   <Layers className="w-5 h-5 text-gray-600" />
//                   <span className="text-gray-700 font-medium">agency</span>
//                 </div>
//                 <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
//                   <Cloud className="w-5 h-5 text-gray-600" />
//                   <span className="text-gray-700 font-medium">application</span>
//                 </div>
//                 <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
//                   <Rocket className="w-5 h-5 text-gray-600" />
//                   <span className="text-gray-700 font-medium">business</span>
//                 </div>
//                 <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
//                   <Building2 className="w-5 h-5 text-gray-600" />
//                   <span className="text-gray-700 font-medium">company</span>
//                 </div>
//               </div>

            

//             <div className="flex  flex-col items-center mt-20">

//       <div className="bg-white relative rounded-2xl ml-[580px] w-[1130px] top-[150px] shadow-xl p-6">
//         <div className="flex gap-4 items-center">
        
//           <div className="relative flex-1 min-w-[200px]">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input
//               type="text"
//               placeholder="Search for jobs"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

          
//           <div className="relative flex-1 min-w-[180px]">
//             <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <select
//               value={location}
//               onChange={(e) => setLocation(e.target.value)}
//               className="w-full pl-10 pr-10 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
//             >
//               <option value="">Location</option>
//               <option value="sumgayit">Sumgayit</option>
//               <option value="ehmedli">Ehmedli</option>
//               <option value="masazir">Masazir</option>
//               <option value="quba">Quba</option>
//             </select>
//           </div>

     
//           <div className="relative flex-1 min-w-[180px]">
//             <BarChart3 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <select
//               value={jobLevel}
//               onChange={(e) => setJobLevel(e.target.value)}
//               className="w-full pl-10 pr-10 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
//             >
//               <option value="">Job level</option>
//               <option value="junior">Junior</option>
//               <option value="middle">Middle</option>
//               <option value="senior">Senior</option>
//             </select>
//           </div>

//           {/* Department */}
//           <div className="relative flex-1 min-w-[180px]">
//             <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <select
//               value={department}
//               onChange={(e) => setDepartment(e.target.value)}
//               className="w-full pl-10 pr-10 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
//             >
//               <option value="">Department</option>
//               <option value="design">Design</option>
//               <option value="development">Development</option>
//               <option value="business">Business</option>
//             </select>
//           </div>
//         </div>
//       </div>

    
//     </div>

        
//             </div>

          
//             <div className="hidden lg:block relative">
//               <div className="absolute inset-0 bg-gradient-to-br from-purple-300 via-blue-300 to-purple-400 opacity-60 blur-3xl rounded-full transform scale-150"></div>
//             </div>
//           </div>
//         </div>
//       </div>





//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 ">
//         <h1 className="font-bold text-[35px] ml-[240px] mt-8">Featured jobs</h1>


//         <div className="mt-2 gap-12 ml-[240px] grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
//    <JobsList
//           searchQuery={searchQuery}
//           jobLevel={jobLevel}
//           department={department}
//           location={location}
//         />

// </div>




//       </div>



//       <div className="min-h-screen bg-gray-50 p-8">
//     <div className="max-w-7xl mx-auto">
//       <div className="flex justify-between items-start mb-8">
//         <div>
//           <h1 className="text-4xl font-bold mb-2">Featured companies</h1>
//           <p className="text-gray-500 max-w-xl">
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
//           </p>
//         </div>
//         <button className="text-gray-700 font-medium hover:text-gray-900">See all companies</button>
//       </div>

//       <div className="grid grid-cols-4 gap-4 mb-12">
//         {companies.map((c) => (
//           <div key={c.name} className={`bg-white rounded-xl p-6 hover:shadow-lg transition-shadow ${c.selected ? 'ring-2 ring-indigo-600' : ''}`}>
//             <div className="flex items-start gap-4">
//               <div className={`${c.color} w-14 h-14 rounded-xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0`}>
//                 {c.icon}
//               </div>
//               <div className="flex-1">
//                 <h3 className={`font-semibold text-lg mb-1 ${c.selected ? 'text-indigo-600' : 'text-gray-900'}`}>{c.name}</h3>
//                 <a href="#" className="text-gray-600 text-sm flex items-center gap-1 hover:text-gray-900">
//                   Learn more <ArrowUpRight className="w-4 h-4" />
//                 </a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-2 gap-6">
//         <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-12 text-white">
//           <h2 className="text-3xl font-bold mb-3">Post a featured job</h2>
//           <p className="mb-6 text-blue-100">
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit tincidunt sit venenatis, vulputate tristique fringilla ut.
//           </p>
//           <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
//             Post a featured job
//           </button>
//         </div>

//         <div className="bg-white rounded-2xl p-12">
//           <h2 className="text-3xl font-bold mb-3">Post a free job</h2>
//           <p className="mb-6 text-gray-500">
//             Aliquet quam euismod sem ut vulputate fermentum non semper proin morbi in sollicitudin ornare urna turpis.
//           </p>
//           <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
//             Post a free job
//           </button>
//         </div>
//       </div>
//     </div>
//   </div>






//     </>
//   );
// };

// export default Home;









import "../../../index.css";
import JobsList from "../../components/JobList";

import React, { useState, useEffect } from "react";

import JobSiteLoader from '../../../JobSiteLoader';

const companies = [
  { name: 'Facebook', color: 'bg-blue-600', icon: 'f' },
  { name: 'Twitter', color: 'bg-sky-400', icon: '🐦' },
  { name: 'Webflow', color: 'bg-blue-600', icon: 'W' },
  { name: 'YouTube', color: 'bg-red-600', icon: '▶' },
  { name: 'Messenger', color: 'bg-gradient-to-br from-purple-500 to-blue-500', icon: '💬' },
  { name: 'Discord', color: 'bg-indigo-600', icon: '🎮', selected: true },
  { name: 'Whatsapp', color: 'bg-green-500', icon: '💬' },
  { name: 'Pinterest', color: 'bg-red-600', icon: 'P' }
];

import {
  Layers,
  Cloud,
  Rocket,
  Building2,
  Search,
  MapPin,
  BarChart3,
  ArrowUpRight
} from "lucide-react";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [jobLevel, setJobLevel] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    // Показываем loader 5 секунд
    setTimeout(() => {
      setLoading(false);
    }, 5000);
  }, []);
  
  if (loading) {
    return <JobSiteLoader />;
  }

  return (
    <>
      <div
        className="relative w-full pt-16 pb-24 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-vector/blurred-color-gradient-background-abstract-blue-purple-white-grain-gradation-texture-vector-soft-blue-white-noise-texture-blur-abstract-background_25346-5297.jpg?w=360')",
        }}
      >
        <div className="max-w-7xl mt-[60px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
         
            <div>
              <div className="inline-block mb-4">
                <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
                  BEST TECH JOBS
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Find your perfect job
                <br />
                in the tech industry
              </h1>

              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
                eiusmod tempor incididunt ut labore et dolore.
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-4 mb-12">
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <Layers className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700 font-medium">agency</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <Cloud className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700 font-medium">application</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <Rocket className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700 font-medium">business</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <Building2 className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700 font-medium">company</span>
                </div>
              </div>

            <div className="flex flex-col items-center mt-20">
              <div className="bg-white relative rounded-2xl ml-[580px] w-[1130px] top-[150px] shadow-xl p-6">
                <div className="flex gap-4 items-center">
        
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search for jobs"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="relative flex-1 min-w-[180px]">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                    >
                      <option value="">Location</option>
                      <option value="sumgayit">Sumgayit</option>
                      <option value="ehmedli">Ehmedli</option>
                      <option value="masazir">Masazir</option>
                      <option value="quba">Quba</option>
                    </select>
                  </div>

                  <div className="relative flex-1 min-w-[180px]">
                    <BarChart3 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select
                      value={jobLevel}
                      onChange={(e) => setJobLevel(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                    >
                      <option value="">Job level</option>
                      <option value="junior">Junior</option>
                      <option value="middle">Middle</option>
                      <option value="senior">Senior</option>
                    </select>
                  </div>

                  {/* Department */}
                  <div className="relative flex-1 min-w-[180px]">
                    <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                    >
                      <option value="">Department</option>
                      <option value="design">Design</option>
                      <option value="development">Development</option>
                      <option value="business">Business</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-300 via-blue-300 to-purple-400 opacity-60 blur-3xl rounded-full transform scale-150"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 ">
        <h1 className="font-bold text-[35px] ml-[452px] mt-8">Featured jobs</h1>

        <div className="mt-2 gap-12 ml-[254px] grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
          <JobsList
            searchQuery={searchQuery}
            jobLevel={jobLevel}
            department={department}
            location={location}
          />
        </div>
      </div>

      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Featured companies</h1>
              <p className="text-gray-500 max-w-xl">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
            <button className="text-gray-700 font-medium hover:text-gray-900">See all companies</button>
          </div>

          <div className="grid grid-cols-4 gap-4 mb-12">
            {companies.map((c) => (
              <div key={c.name} className={`bg-white rounded-xl p-6 hover:shadow-lg transition-shadow ${c.selected ? 'ring-2 ring-indigo-600' : ''}`}>
                <div className="flex items-start gap-4">
                  <div className={`${c.color} w-14 h-14 rounded-xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0`}>
                    {c.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold text-lg mb-1 ${c.selected ? 'text-indigo-600' : 'text-gray-900'}`}>{c.name}</h3>
                    <a href="#" className="text-gray-600 text-sm flex items-center gap-1 hover:text-gray-900">
                      Learn more <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-12 text-white">
              <h2 className="text-3xl font-bold mb-3">Post a featured job</h2>
              <p className="mb-6 text-blue-100">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit tincidunt sit venenatis, vulputate tristique fringilla ut.
              </p>
              <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Post a featured job
              </button>
            </div>

            <div className="bg-white rounded-2xl p-12">
              <h2 className="text-3xl font-bold mb-3">Post a free job</h2>
              <p className="mb-6 text-gray-500">
                Aliquet quam euismod sem ut vulputate fermentum non semper proin morbi in sollicitudin ornare urna turpis.
              </p>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Post a free job
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;