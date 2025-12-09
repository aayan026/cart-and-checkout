import React, { use, useState } from "react"
import data from "../../public/data"

function Main(){

    const [datas,setDatas]=useState(data)
    const [phone,setNPhone]=useState("")
  const submitButtonClick = (ev:any) => {
    ev.preventDefault(ev);  
    const phoneRegex = /^[0-9]+$/; 
    if (!phoneRegex.test(phone)) {
      alert("Phone must contain only numbers!");
      return;
    }
    else{
    alert("Order confirmed!");
  }
};

    return(
        <main>
            <div id="container">
                <div id="firstLayout">
                    <p>Product</p>
                    <p>Quantity</p>
                </div>
                  <div>
                   {datas.map((item)=>(
                        <div className="elements">
                            <div className="image-container">
                              <img src={`/images/${item.img}`} alt="" />
                            </div>
                            <div className="info">
                            <h1 className="name">{item.name}</h1>
                            <p id="description">{item.description}</p>
                            <p id="price">{item.price}</p>
                            <div className="links">
                                <a href="">Favorites</a>
                                <a href="">Delete</a>
                            </div>
                        </div>
                        <div>
                            <input className="input" type="number" min="1" max="99" />
                        </div>
                        </div>
                   ))}
                            <div id="buttons">
                            <button>Clear cart</button> 
                            <button id="blackButton">Continue shopping</button>
                        </div>
                </div>
            </div>
            <div className="checkout-box">
                    <form onSubmit={submitButtonClick}>
                        <h1>Order Checkout</h1>
                        <input type="text" placeholder="Full Name" required  />                        
                        <input type="text" value={phone} onChange= {(e)=>setNPhone(e.target.value)}placeholder="+1 (904) 000-8080" required />
                        <input type="text" placeholder="Shipping Address" required />
                        <p className="total">Total: <span> 1672.07 usd.</span></p>
                        <button className="submitButton" type="submit" >Place Order</button>
                    </form>
                </div>
        </main>
    )
}
export default Main