import phone from './image/famicons_call-outline.svg'
import map from './image/Group.svg'
import mail from './image/mail.svg'

import './Feedback.css'

const Feedback = () => {
    return ( 
        <section className="feedback">
            <div className="container">
                <div className="feedback__box">
                    <div className="feedback__form">
                        <p className="feedback__title">Остались вопросы?</p>
                        <p className="feedback__text">Оставьте заявку — наш менеджер свяжется с вами в течение часа и ответит на все вопросы о подписке.</p>
                        <div className="feedback__form__box">
                            <form className="feedback__form__form" action="">
                                <input className='feedback__input' type="text" placeholder="Ваше имя"/>
                                <input className='feedback__input' type="text" placeholder="Телефон"/>
                                <button className="feedback__form__btn">Оставить заявку</button>
                            </form>
                            <p className='confidicial'>Нажимая кнопку, вы соглашаетесь с <a href="">политикой обработки персональных данных</a></p>
                        </div>
                    </div>
                    <div className="feedback__contact">
                        <button>
                            <div className='feedback__content__btn'>
                                <div className='feedback__icon'>
                                    <img src={phone} alt="" />
                                </div>
                                <div className='feedback__box__text'>
                                    <p className='feedbck___title__btn'>Телефон</p>
                                    <p className='feedback__contact__btn'>+7 (999) 000-00-00</p>
                                </div>
                            </div>
                        </button>
                        <button>
                            <div className='feedback__content__btn'>
                                <div className='feedback__icon'>
                                    <img src={map} alt="" />
                                </div>
                                <div className='feedback__box__text'>
                                    <p className='feedbck___title__btn'>Адрес</p>
                                    <p className='feedback__contact__btn'>Улица пушкина, дом колотушкина</p>
                                </div>
                            </div>
                        </button>
                        <button>
                            <div className='feedback__content__btn'>
                                <div className='feedback__icon'>
                                    <img src={mail} alt="" />
                                </div>
                                <div className='feedback__box__text'>
                                    <p className='feedbck___title__btn'>Email</p>
                                    <p className='feedback__contact__btn'>welcome@kitezh-grad.ru</p>
                                </div>
                            </div>
                        </button>
                        <div className='feedback__map__box'>

                        </div>
                    </div>
                </div>
            </div>
        </section>
     );
}
 
export default Feedback;