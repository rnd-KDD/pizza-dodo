import "./MainHeader.css"
function Header() {
    return (
        <>  
              <div className="line"></div>
            <header className="MainHeader">
                <div className="container">
                    <div className="head">
                        <div className="left">
                            <img src="https://media.dodostatic.net/image/r:146x146/019f227f92a2799eaa23e32e2f52cc97.webp" alt="" />
                            <div className="text">
                                <h3>додо пицца</h3>
                                <h5>1539 пиццерий в 28 странах</h5>
                            </div>
                        </div>
                        <div className="right">
                            <button>Корзина</button>
                        </div>
                    </div>
                </div>
        </header >
        </>
    )
}
export default Header