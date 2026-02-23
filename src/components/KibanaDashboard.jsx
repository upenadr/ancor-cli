import React from "react";

const KibanaDashboard = ({type}) => {
  // const iframeUrl = "https://192.168.3.225/kibana/app/dashboards?auth_provider_hint=anonymous1#/view/9db34030-f581-11ed-9db3-cd89f44dde6a?embed=true&_g=(refreshInterval:(pause:!t,value:60000),time:(from:'2024-01-11T18:30:00.000Z',to:now))&_a=()&show-top-menu=true&show-query-input=true&show-time-filter=true";
  return (
    // <div style={{width:"1473px",position:"absolute",left:"49px",height:"1000px",top:"-27px"}}>
    <iframe
      src="https://192.168.3.225/ServerAdminBackend/kibana/app/dashboards#/view/9db34030-f581-11ed-9db3-cd89f44dde6a?embed=true&_g=(refreshInterval:(pause:!t,value:60000),time:(from:'2024-01-11T18:30:00.000Z',to:now))&_a=()"
      style={{ width: "97%", height: "100vh", marginLeft: "40px" }}
    ></iframe>
  );
};

export default KibanaDashboard;
