import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);

  const getData = async () => {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=10",
    );

    const data = await response.data;
    console.log(response.data);
    setData(data);
  };

  useEffect(() => {
    getData();
  
   
  }, [])
  

  return (
    <div className="h-screen bg-black px-5 py-5">
     

      <div className="flex gap-4 flex-wrap">
        {data.map(function (e, idx) {
          return (
            <div key={idx} className="text-white text-center">
              {e.author}
              <img className="h-40 w-44 rounded" src={e.download_url} alt="" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default App;
