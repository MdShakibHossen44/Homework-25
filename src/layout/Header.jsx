import Container from "../components/Container"
import Flex from "../components/Flex"
import Image from "../components/Image"
import logo from "../assets/logo.png"
import Button from "../components/Button"

const Header = () => {
  return (
  <div className={"bg-[#0A0F1C] py-6"}>
<Container>
  <Flex className={"justify-between"}>
    <div className="">
        <Image imgSrc={logo} />

    </div>
     <div className="">
        <ul>
            <Flex className={"text-[#94A3B8] text-[15px] font-Inter font-medium gap-x-10"}>
            <li>Home</li>
            <li>About</li>
            <li>Skills</li>
            <li>Projects</li>
            <li>Experience</li>
            <li>Contact</li>
        </Flex>
        </ul>
     </div>
      <div className="">
        <Button text={"Download CV"} />
      </div>
  </Flex>
</Container>
  </div>
  )
}

export default Header





