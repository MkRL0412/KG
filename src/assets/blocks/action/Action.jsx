import bg from './image/action__bg.png'

import './Action.css'

const Action = () => {
    return ( 
        <section className="action">
            <div className="container">
                <h2 className='action__title'>Акции</h2>
                <div className="action__box">
                    
                    <div className="action__card">
                        <img className="action__card__bg" src={bg} alt="" />
                        <div className='action__card__content'>
                            <h3 className="action__card__title">
                            Оздоровительный центр Нептун
                        </h3>
                        <p className="action__card_desc">
                            Вход в спа зону с понедельника по пятницу (включительно) с 10.00 до 14.00 по цене 2.800₽/человек, время прибывания 3 часа.
                        </p>
                        <button className="action__button">Забронировать</button>
                        </div>
                    </div>
                    <div className="action__card">
                        <img className="action__card__bg" src={bg} alt="" />
                        <h3 className="action__card__title">
                            Оздоровительный центр Нептун
                        </h3>
                        <p className="action__card_desc">
                            Вход в спа зону с понедельника по пятницу (включительно) с 10.00 до 14.00 по цене 2.800₽/человек, время прибывания 3 часа.
                        </p>
                        
                        <button className="action__button">Забронировать</button>
                        
                        
                    </div>
                </div>
            </div>
        </section>
     );
}
 
export default Action;