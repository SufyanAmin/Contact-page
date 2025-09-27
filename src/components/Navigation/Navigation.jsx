import styles from './Navigation.module.css';

const Navigation = () => {
  console.log(styles)
  return (
<nav className={`${styles.navigation} container`}>
    <div className="logo">
       <h1>Let’s Connect</h1>
    </div>
    <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
    </ul>
</nav>
  )
}

export default Navigation
