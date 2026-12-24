import { pizzaData } from "../../mockdata/mockdata"
import Card from "../card/card"


function Main() {
    return (<>
        {
            pizzaData.map((el) => <Card url={el.photo} text={el.text} key={el.id} lin={el.price}/>)
        }
    </>)
}

export default Main