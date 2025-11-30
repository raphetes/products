import React from "react";
import styles from "./Produtos.module.css";
import useFetch from "./useFetch";
import Head from "./Head";
import { Link } from "react-router-dom";

const Produtos = () => {
  const { data, loading, error, request } = useFetch();

  React.useEffect(() => {
    request("https://ranekapi.origamid.dev/json/api/produto/");
  }, [request]);

  if (loading) {
    <p>carregando...</p>;
  }
  if (error) {
    <p>{error}</p>;
  }
  if (data !== null) {
    return (
      <div className={styles.container}>
        <Head title="Produtos" description="Home" />
        {data &&
          data.map((item) => (
            <Link
              to={`produtos/${item.id}`}
              key={item.id}
              className={styles.itemWrapper}
            >
              <img src={item.fotos[0].src} alt="imagem produto" />
              <h2 className={styles.titleItem}>{item.nome}</h2>
            </Link>
          ))}
      </div>
    );
  }
};

export default Produtos;
