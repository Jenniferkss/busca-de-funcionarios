import styles from './CardFuncionarios.module.css'

function Card ({nome,foto,cargo}) {
  return (
    <>
    <div className={styles.card}>
        <img className={styles["card-foto"] } src= {foto}/>
        <h2 className={styles["card-title"]}>{nome}</h2>
        <p className={styles["card-cargo"]}>{cargo}</p>
    </div>
    </>
  )
}

export default Card 