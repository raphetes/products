import React from "react";
import styles from "./Contato.module.css";
import contatoImg from "./assets/contato.jpg";
import Head from "./Head";

const Contato = () => {
  return (
    <div className={styles.container + ' animeLeft'}>
      <Head title="Contato" description="Contato" />
      <img src={contatoImg} alt="imagem do contato" className={styles.img} />
      <div className={styles.textContainer}>
        <h2>Entre em contato.</h2>
        <ul>
          <li>email@gmail.com</li>
          <li>Tel: (19) 99999-9999</li>
          <li>Novigrad e Skellige</li>
        </ul>
      </div>
    </div>
  );
};

export default Contato;
