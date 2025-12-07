import img1 from './image/typcn_user-add-outline.svg'
import img2 from './image/mynaui_calendar.svg'
import img3 from './image/proicons_home.svg'

import './Instruction.css'

const Instruction = () => {
    return ( 
        <section className="instruction">
            <div className="container">
                <div className='instruction__box'>
                    <h2 className="instruction__title">Как это работает</h2>
                    <h3 className="instruction__subtitle">Мы предлагаем уникальную систему клубного отдыха. Ваш загородный дом без забот о строительстве и обслуживании.</h3>
                    <div className='instruction__card__box'>
                        <div className='instruction_card'>
                            <div className='image__card'>
                                <img src={img1} alt="" />
                            </div>
                            <div className='content__card'>
                                <p className='title__card'>
                                    Оформление подписки
                                </p>
                                <p className='text__card'>
                                    Выберите тариф, который подходит вашей семье, и оформите клубную карту онлайн.
                                </p>
                            </div>
                        </div>
                        <div className='instruction_card'>
                            <div className='image__card'>
                                <img src={img2} alt="" />
                            </div>
                            <div className='content__card'>
                                <p className='title__card'>
                                    Бронирование дат
                                </p>
                                <p className='text__card'>
                                    В удобном личном кабинете выберите желаемые дни для отдыха.
                                </p>
                            </div>
                        </div>
                        <div className='instruction_card'>
                            <div className='image__card'>
                                <img src={img3} alt="" />
                            </div>
                            <div className='content__card'>
                                <p className='title__card'>
                                    Заезд и отдых
                                </p>
                                <p className='text__card'>
                                    Приезжайте в подготовленный дом. Никаких формальностей на ресепшн — умный доступ.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
     );
}
 
export default Instruction;