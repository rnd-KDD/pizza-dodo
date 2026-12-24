import "./card.css"

function Card({url,text,lin}){
    return(
        <>
        <div className="card">
            <img src={url} alt="" />
            <h2>{text}</h2>
            <button>{lin}</button>
        </div>
        </>
    )
     

}

export default Card