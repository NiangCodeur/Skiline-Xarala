import { MdOutlineMenuOpen } from "react-icons/md";
import logo from "../assets/logo.png"
import Button from "./Button"
import { Link } from "react-router-dom";
interface MenuItem {
  name: string,
  link: string
}

const menuItems : MenuItem[] = [
  { name: "Acceuil", link: "/"},
  { name: "Services", link: "/services"},
  { name: "About", link: "/about"},
  { name: "Contact", link: "/contact"},
]
export default function Header() {
  return (
    <>
    <section className="flex items-center justify-between p-9 bg-[#FDF2E1]">
      <img src={logo} alt="" />
      <div className="hidden lg:flex gap-8 items-center">
        <ul className="flex gap-8">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a className="hover:text-amber-500 " href={item.link}>{item.name}</a>
            </li>
          ))}
        </ul>
        <Link to="/sign_in">
        <Button text="Login" />
        </Link>
        <Link to="/sign_up">
        <Button text="Se connecter" />
        </Link>
      </div>
      <MdOutlineMenuOpen className="text-6xl lg:hidden block cursor-pointer w-10"/>
    </section>
    </>
  )
}
