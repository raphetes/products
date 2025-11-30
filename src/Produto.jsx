import React from "react";
import { useParams } from "react-router-dom";
import useFetch from "./useFetch";
import styles from "./Produto.module.css";
import Head from "./Head";

const Produto = () => {
  const params = useParams();
  const { data, loading, error, request } = useFetch();

  React.useEffect(() => {
    request(`https://ranekapi.origamid.dev/json/api/produto/${params.id}`);
  }, []);

	if(loading) return <p>Carregando...</p>
	if(error) return <p>{error}</p>
  if (data !== null) {
    return (
      <div className={styles.container + ' animeLeft'}>
        <Head title={'Produto ' + params.id} description="Home" />
        <img
          src={data.fotos[0].src}
          alt="imagem"
          className={styles.imgProduto}
        />
        <div className={styles.containerText}>
          <h2 className={styles.title}>{data.nome}</h2>
          <p className={styles.price}>R${data.preco}</p>
          <p className={styles.description}>{data.descricao}</p>
        </div>
      </div>
    );
  }
};

export default Produto;
