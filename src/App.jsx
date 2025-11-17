import React from "react";
import Buttons from "./Buttons";

const App = () => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(null)

  async function fetchar(url) {
    setLoading(true)
    const response = await fetch(url);
    const json = await response.json();
    setData(json);
    setLoading(false)
  }

  return (
    <div>
      <Buttons fetchar={fetchar}/>


      {loading && 'Loading items...'}
      {!loading && data && (
        <div>
          <h1>{data.id}</h1>
          <p>Preço: {data.preco}</p>
          <img src={data.fotos[0].src} alt={data.id} />
        </div>
      )}
    </div>
  );
};

export default App;
