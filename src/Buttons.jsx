import React from "react";

const Buttons = ({ fetchar }) => {
  const listaItems = ["Smartphone", "Tablet", "Notebook"];
	const url = "https://ranekapi.origamid.dev/json/api/produto/"

  return (
    <div>
      {listaItems.map((item) => (
        <button
          key={item}
          style={{ margin: "0 1rem" }}
          onClick={() => fetchar(url + item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default Buttons;
