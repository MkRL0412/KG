import promo from './image/promo.jpg'
import logotype from '../../image/logotype_green.svg'

import './promotion.css'
import { useEffect, useState } from 'react'

const Promotion = () => {
    const initialSeconds = 24 * 60 * 60;

  // Загрузка времени из localStorage или использование начального значения
  const [timeLeft, setTimeLeft] = useState(() => {
    const savedTime = localStorage.getItem('countdownTimeLeft');
    return savedTime ? parseInt(savedTime) : initialSeconds;
  });

  useEffect(() => {
    // Сохранение времени в localStorage
    localStorage.setItem('countdownTimeLeft', timeLeft);

    // Установка интервала для отсчета
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    // Очистка интервала при размонтировании компонента
    return () => clearInterval(timer);
  }, [timeLeft]); // Перезапускаем эффект при изменении timeLeft

  // Преобразование секунд в дни, часы, минуты, секунды (можно добавить больше)
  const seconds = Math.floor(timeLeft % 60);
  const minutes = Math.floor((timeLeft / 60) % 60);
  const hours = Math.floor((timeLeft / (60 * 60)) % 24);
  

  // Форматирование для отображения
  const formattedTime = `${String(hours).padStart(2,0)}:${String(minutes).padStart(2,0)}:${String(seconds).padStart(2,0)}`;

    
    
    return ( 
        <section className="promotion">
            <div className="container">
                <div className="promotion__box">
                    <div className="promotion__col">
                        
                        <div className="block__day">
                            <p className="num">{formattedTime}</p>
                        </div>
                        <div className='promotion__text'>Осталось, чтобы купить подписку за лучшую цену</div>
                    </div>
                    <div className="promotion__col">
                        <div className='promotion__logotype'>
                            <img src={logotype} alt="" />
                            <div className='promotion__contant'>
                                <p className='promotion__title'>Осталось только sss часа, чтобы успеть оформить подписку на семейный отдых по самой выгодной стоимости - 7999 р/мес</p>
                                <p className='promotion__info'>В стоимость уже включено: Великолепные завтраки Банный комплекс, СПА, бассейн При бронировании проживания на ноябрь и декабрь, с понедельника по четверг, до 30 ноября (включительно) вы ещё можете воспользоваться нашим предложением!Акция действует только при бронировании через ресепшн.</p>
                            </div>
                            <form className='promotion__form' action="">
                                <label htmlFor="">Ваше имя</label>
                                <input className='promotion__input__name' type="text" placeholder='Введите имя'/>
                                <label htmlFor="">Ваш номер телефона</label>
                                <input className='promotion__input__number' type="text" placeholder='+7 000 000-00-00'/>
                                <button className='promotion__button__send'>Жду звонка</button>
                            </form>
                            <p className='promotion__personal'>Вы даете согласие на <a href="">обработку персональных данных</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
     );
}
 
export default Promotion;