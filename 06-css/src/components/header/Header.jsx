import React from 'react'

//So we uses the css from the index.css which is global which create some problem like two jsx file same class 
// So we create seprate css file for seprate jsx file
import styles from './Header.module.css' 

const Header = () => {
  return (
    <div className={styles.header}>this is Header</div>
  )
}

export default Header