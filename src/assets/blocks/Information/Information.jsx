import oneImage from './image/one.png'
import twoImage from './image/two.png'

import './Information.css'

const Information = () => {
    return ( 
        <section className="information">
            <div className="container">
                <div className='information__box'>
                    <div className="information__text__box">
                        <p>О ПРОЕКТЕ</p>
                        <h2 className="information__title">Ваше пространство для семейного отдыха</h2>
                        <p className="information__text">Китеж‑град — компактная и уютная база в сердце леса: продуманные коттеджи, места для семейных и приватных встреч, оборудованные зоны для активного отдыха и спокойных вечеров — всё, чтобы отдых был простым, качественным и без лишних забот.</p>
                        <p className="information__text">Здесь легко сделать отдых привычкой: один платёж открывает доступ к бронированию на ваших условиях — приезжайте на уикенд или на неделю, когда удобно, без лишних сборов и суеты. Полезные мелочи уже включены: приоритет в выборе дат, готовая инфраструктура и спокойствие, которое возвращает силы.</p>
                        <div className="information__number">
                            <div className="col">
                                <p className="number_title">20+</p>
                                <p className="number_text">Гектаров леса</p>
                            </div>
                            <div className="col">
                                <p className="number_title">20</p>
                                <p className="number_text">Уютных домов</p>
                            </div>
                            <div className="col">
                                <p className="number_title">100%</p>
                                <p className="number_text">Тишины</p>
                            </div>
                        </div>
                    </div>
                    <div className="information__iamge__box">
                        <img src={oneImage} alt="" />
                        <img src={twoImage} alt="" />
                    </div>
                </div>
            </div>
        </section>
     );
}
 
export default Information;