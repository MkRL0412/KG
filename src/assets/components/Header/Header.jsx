import logotype from '../../image/logotype.svg'
import users from '../../getAPI'

import './Header.css'
import { useState } from 'react'
import UserMenu from '../UserMenu/UserMenu'



const Header = () => {
    
    let user = users

    let [userMenu,setUserMenu] = useState(false)

    function test(){
        setUserMenu(!userMenu)
        console.log(userMenu)
    }

    return ( 
        <div className="header">
            <div className="container">
                <div className="header__box">
                    <div className="logotype__header__box">
                        <img src={logotype} alt="" />
                    </div>
                    <div className='menu__header__box'>
                        <ul className='menu__header__list'>
                            <li className='menu__header__item'><a href="">О нас</a></li>
                            <li className='menu__header__item'><a href="">Как работает</a></li>
                            <li className='menu__header__item'><a href="">Преимущества</a></li>
                            <li className='menu__header__item'><a href="">Тарифы</a></li>
                            <li className='menu__header__item'><a href="">Отзывы</a></li>
                            <li className='menu__header__item'><a href="">Контакты</a></li>
                        </ul>
                    </div>
                    <div className='login__header__box'>
                         
                        {user.userStatus?
                            <button className='login__avatar' onClick={test}>
                                {user.userImage?
                                    <img src={user.userImage} alt="" />:
                                    `${user.name[0].toUpperCase()} ${user.lastName[0].toUpperCase()}`    
                                }
                            
                            </button>

                        :
                        <button className='login__button'>Войти</button>
                        }
                        
                        {userMenu?
                            <UserMenu 
                                name={user.name} 
                                lastName={user.lastName} 
                                email={user.email} 
                                userImage={user.userImage}
                                userMenu = {test}
                                />
                            :''
                        } 
                            
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default Header;