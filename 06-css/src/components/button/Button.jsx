import React from 'react'
//So we uses the css from the index.css which is global which create some problem like two jsx file same class 
// So we create seprate css file for seprate jsx file

import styles from './Button.module.css'

const Button = () => {
  return (
    <div className={styles.btn}>This is Button Jsx</div>
  )
}

export default Button