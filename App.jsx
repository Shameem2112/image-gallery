// import React, { useEffect } from "react";
// import axios from "axios";
// import { useState } from "react";

// const App = () => {
//   const [userData, setuserData] = useState([]);

//   const getdata = async () => {
//     const res = await axios.get(
//       "https://picsum.photos/v2/list?page=2&limit=15"
//     );
//     setuserData(res.data);
//   };

// useEffect(()=>{
//     getdata();
// },[])




//   let printUserData = <h3 className="text-lg font-bold">No user available</h3>;
//   if (userData.length > 0) {
//     printUserData = userData.map((elem, idx) => {
//       return (
//         <div key={idx}>
//          <a href={elem.url} target="blank">
//              <div className="h-40 w-44 ">
//             <img
//               className="h-full object-cover rounded"
//               src={elem.download_url}
//               alt=""
//             />
//           </div>
//           <h2 className="font-bold text-lg">{elem.author}</h2>
//          </a>
//          </div>
//       );
//     });
//   }
//   return (
//     <div className="bg-black overflow-auto p-5 text-white h-screen">
//       {/* <button
//         onClick={getdata}
//         className="bg-red-600 px-5 py-2 text-white mb-4 active:scale-95 rounded "
//       >
//         get data
//       </button> */}
//       <div className="flex flex-wrap gap-3">{printUserData}
       
//       </div>
//        <div className="flex justify-center items-center gap-10 mt-5">
//             <button className="bg-blue-400 cursor-pointer active:scale-95 text-2xl px-3 font-bold rounded text-black ">prev</button>
//             <button  className="bg-blue-400 text-2xl px-3 cursor-pointer active:scale-95 font-bold rounded  text-black">next</button>
//         </div>
//       <div></div>
//     </div>
//   );
// };

// export default App;
import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getData = async (pageNum = 1) => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`https://picsum.photos/v2/list?page=${pageNum}&limit=15`);
      setUserData(res.data);
    } catch (err) {
      setError("Failed to fetch data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData(page);
  }, [page]);

  const handlePrev = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleNext = () => {
    setPage((prev) => prev + 1);
  };

  return (
    <div className="bg-black text-white min-h-screen p-6 flex flex-col">
      <h1 className="text-3xl font-extrabold mb-6 text-center">📸 Image Gallery</h1>

      {/* Loading & Error States */}
      {loading && <p className="text-center text-lg">Loading images...</p>}
      {error && <p className="text-center text-red-400">{error}</p>}

      {/* Image Grid */}
      {!loading && !error && (
        <div className="flex flex-wrap gap-4 justify-center">
          {userData.length > 0 ? (
            userData.map((elem) => (
              <a
                key={elem.id}
                href={elem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-105 transition-transform"
              >
                <div className="w-44 h-40 overflow-hidden rounded-lg shadow-lg">
                  <img
                    src={elem.download_url}
                    alt={elem.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="mt-2 text-center font-semibold">{elem.author}</h2>
              </a>
            ))
          ) : (
            <h3 className="text-lg font-bold">No user available</h3>
          )}
        </div>
      )}

      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-10 mt-8">
        <button
          onClick={handlePrev}
          disabled={page === 1}
          className={`bg-blue-400 text-black text-2xl px-4 py-2 font-bold rounded transition-transform active:scale-95 disabled:opacity-50`}
        >
          Prev
        </button>
        <span className="text-xl font-semibold">Page {page}</span>
        <button
          onClick={handleNext}
          className="bg-blue-400 text-black text-2xl px-4 py-2 font-bold rounded transition-transform active:scale-95"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
