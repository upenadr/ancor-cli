import React, { useEffect, useState } from "react";
import "./Display.css";

function Display({fetchData}) {
  let apiResponse;
  let methodName;
  let parameterset = [];
  const [loading, setLoading] = useState(false);
const [networkDetails,setNetworkDetails]=useState([]);

  const FetchNetworkDetails=async()=>{
 setLoading(true);
    apiResponse = true;
    methodName = "networkDetails";
    parameterset= [
                {
                    parameter: [
                        {
                            key: "configurationtype",
                            value: "interface"
                        },{
                            key:"devicename",
                            value:"lo"
                        }
                    ]
                }
            ]

    const res = await fetchData(methodName, parameterset, apiResponse);
    if (res && res.status !== "fail") {
      setNetworkDetails(res.data.networkDetails);
      console.log(res.data.networkDetails,"res.data.networkDetails");
      setLoading(false);
    }
  }

  useEffect(()=>{
FetchNetworkDetails();
  },[])

  return (
    <div className="display-main">
     
    </div>
  );
}
export default Display;
