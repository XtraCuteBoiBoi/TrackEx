import Logo from '../assets/lazy.webp'
import { useNavigate } from 'react-router';
import './NotFound.css'

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className='page-container'>
            <div className='not-found-content-container'>

                <div>
                    <img src={Logo} alt="logo image" />
                </div>
                <div className='description-container'>
                    <div className='status-code-notfound-error'>
                        <span>
                            404
                        </span>
                    </div>
                    <div>
                        <span>
                            Oops, This Page Not Found!
                        </span>

                    </div>
                    <div>
                        <span>
                            The link might be corrupted or the page may have been removed
                        </span>
                    </div>
                    <div>
                        <button onClick={() => navigate('/login')}>Go to Login</button>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default NotFound;