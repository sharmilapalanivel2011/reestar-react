import one from "../assests/images/chicken briyani.jpg"
import two from "../assests/images/tandoori.jpg"
import three from "../assests/images/butter scotch.jpg"
import four from "../assests/images/chilly chicken gravy.jpg"

function Menu(){
    return(
        <form>
    <div class="box">
                <img src={one} alt="" width="250px" height="250px" class="box__one"></img><br/>
                <p class="box__one1">Chicken briyani</p>
                <p class="box__one1">Something which is very </p>
                <p class="box__one1">delicious</p>
                <button>Order Now</button>
            </div>
             <div class="box">
                <img src={two} alt="" width="250px" height="250px" class="box__two"></img><br/>
                <p class="box__one1">Tandoori Chicken</p>
                <p class="box__one1">Something which is very</p>
                <p class="box__one1">delicious</p>
                <button>Order Now</button>
            </div>
            
            <div class="box">
                <img src={four} alt ="" width="250px" height="250px" class="box__three"></img><br/>
                <p class="box__one1">Chilly chicken gravy</p>
                <p class="box__one1">Something which is very</p>
                <p class="box__one1">delicious</p>
                <button>Order Now</button>
            </div>
            <div class="box">
                <img src={three}alt="" width="250px" height="250px" class="box__four"></img><br/>
                <p class="box__one1">Butterscotch icecream</p>
                <p class="box__one1">Somethings which is very </p>
                <p class="box__one1">delicious</p>
                <button>Order Now</button>
             </div>
            </form> 
    )
}

export default Menu