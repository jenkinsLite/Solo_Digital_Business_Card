import style from './Footer.module.css'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

const LINKEDIN = "https://www.linkedin.com/in/mitch-jenkins-012b3321/"
const GITHUB = "https://github.com/jenkinsLite"

export default function Footer() {
    return (
        <div className={style.footer}>
            <a className={style.a} href={LINKEDIN} target="_blank"><FaLinkedin /></a>
            <a className={style.a} href={GITHUB} target="_blank"><FaGithub /></a>
        </div>
    )
}
