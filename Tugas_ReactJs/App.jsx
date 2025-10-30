import Yuzhong from './../assets/img/YuZhong.jpg'
import Chou from './../assets/img/Chou.jpg'
import Paquito from './../assets/img/Paquito.jpg'
import Aldous from './../assets/img/Aldous.png'
import Argus from './../assets/img/Argus.jpg'
import Yin from './../assets/img/Yin.jpg'
import Wanwan from './../assets/img/Wanwan.jpg'
import Zilong from './../assets/img/Zilong.jpg'
import Alucard from './../assets/img/Alucard.jpg'
import './../App.css';

function Gambar(props) {
    return (
        <>
            <img 
                src={props.src} 
                alt="" 
                style={{ width: '350px' }} 
                className="border rounded-1 img-fluid shadow-sm hero-item"
            />
        </>
    )
}

function App() {
    const heroMLBB = [
        { src: Yuzhong, name: 'YuZhong' },
        { src: Zilong, name: 'Zilong' },
        { src: Argus, name: 'Argus' },
        { src: Chou, name: 'Chou' },
        { src: Paquito, name: 'Paquito' },
        { src: Aldous, name: 'Aldous' },
        { src: Yin, name: 'Yin' },
        { src: Wanwan, name: 'Wanwan' },
        { src: Alucard, name: 'Alucard' },
    ];

    return (
        <div className="container">
            <h1 className="bg-primary text-light text-center w-50 mx-auto rounded-3 border border-3 border-black    ">
                List Hero MLBB
            </h1> 
            <div className="row mt-4">
                {heroMLBB.map((hero, index) => (
                    <div 
                        key={index} 
                        className="col-4 d-flex flex-column align-items-center mb-3 hero-container"
                        style={{ cursor: 'pointer' }}
                    >
                        <Gambar src={hero.src} />
                        <p 
                            className="bg-dark text-white border fw-bold p-2 text-center hero-name"
                            style={{ width: '350px' }}
                        >
                            {hero.name}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default App;
