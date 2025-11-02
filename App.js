import React, {useEffect, useState} from "react";

function App(){
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/')          // frontend will be served from its domain; ALB or nginx proxy will route /api -> backend
      .then(r => r.json())
      .then(setData)
      .catch(e => setData({error: e.message}));
  }, []);

  return (
    <div style={{padding:20, fontFamily:'Arial'}}>
      <h1>Fullstack App on AWS (ALB)</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default App;
