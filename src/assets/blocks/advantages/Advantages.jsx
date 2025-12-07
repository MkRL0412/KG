import items from './item'

import './Advantages.css'



const Advantages = () => {
    return ( 
        <section className="advantages">
            <div className="container">
                <div className="advantages__box">
                    <p className="advantages__text">ПРЕИМУЩЕСТВА</p>
                    <h2 className="advantages__title">Все для идеального отдыха</h2>
                    <div className="advantages__block">
                        {items.map(item=>{
                            return (
                                <div key={item.img} className="advantages__card">
                                    <div className="advantages__icon__box">
                                        <img src={item.img} alt="" />
                                    </div>
                                    <p className="advantages__card__title">{item.title}</p>
                                    <p className="advantages__card__text">{item.text}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
     );
}
 
export default Advantages;