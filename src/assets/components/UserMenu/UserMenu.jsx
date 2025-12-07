
import './UserMenu.css'
import close from './image/Vector.svg'

import itemsMenu from './item'


const UserMenu = (props) => {

    

    return ( 
        <div className='header__menu__user'>
            <div className='header__user__info'>
                <div className='top__header'>
                    <button className='close__menu__user' onClick={props.userMenu}>
                        <img src={close} alt="" />
                    </button>
                    <div className='login__avatar'>
                        {props.userImage?
                            <img src={user.userImage} alt="" />:
                            `${props.name[0].toUpperCase()} ${props.lastName[0].toUpperCase()}`    
                        }
                    </div>
                    
                </div>
                
                <p className='header__user__nickname'>
                    {`${props.name} ${props.lastName}`}
                </p>
                <p className='header__user__email'>
                    {`${props.email}`}
                </p>
            </div>
            <div className='header__user__box'>
                <ul className='header__user__list'>
                    {itemsMenu.map(item=>{
                        return (
                            <li className='header__user__item'>
                                <img src={item.img} alt="" />
                                <p>{item.text}</p>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
     );
}
 
export default UserMenu;