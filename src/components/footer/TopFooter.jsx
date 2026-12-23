import "./TopFooter.css"
import { FaRedhat } from "react-icons/fa6";
function TopFooter() {
    return (
        <>
            <div className="container">
                <footer className="TopFooter">

                    <div className="orangeLine">
                        <span className="text_foot">
                            <FaRedhat className="hat" />
                            <p>Проверьте нашу кухню и получите додокоины — хватит на две пиццы</p>
                        </span>
                        <button>Заполнить анкету</button>
                    </div>

                    <div className="main_Foot">
                        <div className="main_left">
                            <div className="main_left_top">
                                <div className="main_left_left">
                                    <h5>Партнерам</h5>
                                    <a>Франшиза</a>
                                    <a>Инвестиции</a>
                                    <a>Поставщикам</a>
                                </div>
                                <div className="main_left_middle">
                                    <h5>Это интересно</h5>
                                    <a>Экскурсии и мастер-классы</a>
                                    <a>Почему мы готовим без перчаток?</a>
                                </div>
                                <div className="main_left_right">
                                    <h5>Контакты</h5>
                                    <a>+998781136567</a>
                                    <a>feedback@dodopizza.uz</a>
                                </div>
                            </div>
                            <div className="main_left_bottom">
                                <div className="som">
                                    <h3>7 773 706 411 so’m</h3>
                                    <h5>Выручка узбекской сети в этом месяце</h5>
                                    <h5>В прошлом — 9 690 888 316 so’m</h5>
                                </div>
                                <div className="pizza">
                                    <h3>1548 пиццерий</h3>
                                    <h5>В 28 странах</h5>
                                </div>
                            </div>
                        </div>

                        <div className="main_right">
                            <img src="https://cdn.dodostatic.net/pizza-site/dist/assets/caa22cc1fc93f3b30126.svg" alt="" />
                            <img src="https://cdn.dodostatic.net/pizza-site/dist/assets/4c9932b79857a9717b17.svg" alt="" />
                            <img src="https://cdn.dodostatic.net/pizza-site/dist/assets/feb96a74c8162ed00f7d.svg" alt="" />
                            
                        </div>
                    </div>

                </footer>
            </div>
        </>
    )
}

export default TopFooter