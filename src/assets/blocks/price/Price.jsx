import check from './image/dashicons_yes.png'
import check2 from './image/Vector.png'
import './Price.css'

const Price = () => {
    return ( 
        <section className="price">
            <div className="container">
                <div className='price__box'>
                    <h2 className="price__title">Тарифы</h2>
                    <h3 className="price__subtitle">Выберите формат отдыха, который подходит именно вам</h3>
                    <div className="price__block">
                        <div className="price__card">
                            <p className="price__card__title">
                                Клубная карта
                            </p>
                            <p className="price__card__price">
                                5000 ₽ <span>/ месяц</span>
                            </p>
                            <p className="price__card__desc">
                                Идеально для нескольких уикендов
                            </p>
                            <ul className="price__plus__list">
                                <li className="price__plus__item">
                                    <img src={check} alt="" />
                                    <p>Какие-то фишки</p>    
                                </li>
                                <li className="price__plus__item">
                                    <img src={check} alt="" />
                                    <p>Какие-то фишки</p>    
                                </li>
                                <li className="price__plus__item">
                                    <img src={check} alt="" />
                                    <p>Какие-то фишки</p>    
                                </li>
                                <li className="price__plus__item">
                                    <img src={check} alt="" />
                                    <p>Какие-то фишки</p>    
                                </li>
                            </ul>
                            <button className='price__button'>Выбрать</button>
                        </div>
                        <div className="price__card__recommended">
                            <p className="price__card__title">
                                Клубная карта
                            </p>
                            <p className="price__card__price">
                                55000 ₽ <span>/ месяц</span>
                            </p>
                            <p className="price__card__desc">
                                Для тех, кто хочет быть ближе к природе регулярно
                            </p>
                            <ul className="price__plus__list">
                                <li className="price__plus__item">
                                    <img src={check2} alt="" />
                                    <p>Какие-то фишки</p>    
                                </li>
                                <li className="price__plus__item">
                                    <img src={check2} alt="" />
                                    <p>Какие-то фишки</p>    
                                </li>
                                <li className="price__plus__item">
                                    <img src={check2} alt="" />
                                    <p>Какие-то фишки</p>    
                                </li>
                                <li className="price__plus__item">
                                    <img src={check2} alt="" />
                                    <p>Какие-то фишки</p>    
                                </li>
                            </ul>
                            <button className='price__button'>Выбрать</button>
                        </div>
                    </div>
                </div>
            </div>
            
        </section>
     );
}
 
export default Price;