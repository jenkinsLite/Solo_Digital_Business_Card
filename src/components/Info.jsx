import style from './Info.module.css'
import headShot from '../assets/mitch-jenkins-hs.jpeg'
import { FaEnvelope } from 'react-icons/fa'

const JSC = "https://jenkinssoftwareconsulting.com"
const EMAIL = "mailto:mitch@jenkinssoftwareconsulting.com"

export default function Info() {
    return (
        <>
            <img className={style.img} src={headShot} alt="Mitch Jenkins Photo"/>
            <h1 className={style.h1}>Mitch Jenkins</h1>
            <h2 className={style.h2}>Fullstack Developer</h2>
            <a className={style.a} href={JSC} target="_blank">JenkinsSoftwareConsulting.com</a>
            <button className={style.email} href={EMAIL}><FaEnvelope />Email</button>
        </>
    )
}
