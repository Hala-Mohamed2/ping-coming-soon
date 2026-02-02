import { FaFacebookF , FaTwitter  } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";

export default function Footer() {
return (
    <div className="pb-16">
        <div className="flex gap-6 text-blue-600 text-center mx-auto pl-11">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
        </div>
        <p className="text-gray-500 text-[10px] pt-6">&copy;Copyright Ping. All rights reserved.</p>
    </div>
)
}
