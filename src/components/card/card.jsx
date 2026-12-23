import "./card.css"

function Card({url,text,lin}){
    return(
        <>
        <div className="card">
            <img src="https://media.dodostatic.net/image/r:584x584/11ef91c63b95798e9396032fdbccd540.webp" alt="" />
            <h2>{text}</h2>
            <button>{lin}</button>
        </div>
        </>
    )
     

}

export default Card