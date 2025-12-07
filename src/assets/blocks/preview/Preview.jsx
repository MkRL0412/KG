import './Preview.css'

const Preview = () => {
    return ( 
        <section className="preview">
            <div className="container">
                <div className="preview__box">
                    <h1 className="title__preview">Семейный отдых по подписке в любое время</h1>
                    <h2 className="subtitle__preview">Удобный и уютный семейный отдых в абсолюно новом формате</h2>
                    <div className="preview__button__box">
                        <button className="preview__button">Забронировать отдых</button>
                        <button className="preview__button">Узнать больше</button>
                    </div>
                </div>
            </div>
        </section>
     );
}
 
export default Preview;