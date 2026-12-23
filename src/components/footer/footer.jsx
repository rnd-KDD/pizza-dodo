import "./footer.css"
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";
function Footer() {
    return (
        <>
            
            <footer>
                <div className="container">
                    <div className="line"></div>
                    <div className="foot">
                        <div className="foot_left">
                            <h3>додо пицца © 2026</h3>
                            <div className="jk">
                                <a href="">Правовая информация</a>
                                <a href="">Калорийность и состав</a>
                            </div>
                        </div>
                        <div className="foot_right">
                            <span><FaFacebookSquare className="icon" /></span>
                            <span> <FaInstagram className="icon" /></span>
                            <span><FaYoutube className="icon" /></span>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer