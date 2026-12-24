import "./TopBar.css"
import Global from "../../../public/global.svg"
function TopBar() {
    return (
        <div className="head">
            <div className="container">
                <header>
                    <div className="topBar_l">
                        <span className="live">
                            <span className="live-dot"></span>
                            Live
                        </span>
                        <div className="dropdown">
                            <a href="#" className="dropdown-title">
                                О Додо ∨
                            </a>

                            <div className="dropdown-menu">
                                <a href="#">Работа в Додо</a>
                                <a href="#">Франшиза</a>
                                <a href="#">О нас</a>
                                <a href="#">Контакты</a>
                            </div>
                        </div>

                        <a href="#">Акции</a>
                        <a href="#">Додокоины</a>
                        <a href="#">📞 +998781136567</a>

                    </div>
                    <div className="topBar_r">
                        <span className="lang">
                            <img src={Global} alt="" />
                            Язык
                        </span>
                    </div>
                </header>

            </div>
        </div>
    )
}

export default TopBar