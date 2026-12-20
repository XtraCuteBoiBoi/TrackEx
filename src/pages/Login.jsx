import './SignUp.css'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import Logo from '../assets/logo.png'
import PasswordButton from '../components/PasswordButton';
import SubmitFormButton from '../components/SubmitFormButton'

const Login = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [failedAttempts, setFailedAttempts] = useState(0);
    const [countdown, setCountdown] = useState(0);
    const [userData, setUserData] = useState({
        email: "",
        password: ""
    });

    useEffect(() => {
        if (countdown <= 0) return;

        const timer = setInterval(() => {
            setCountdown(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);

    }, [countdown])

    const handleChange = (e) => {
        // e.target refers to the input element that triggered the event (e.g. name="templateName", value ="Buy Gift")
        const { name, value } = e.target;
        setUserData((user) => ({
            ...user,
            [name]: value
        }))
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault()

        if (countdown > 0 || isSubmitting) return;

        let { email, password } = userData;

        if (!email.trim() || !password.trim()) return toast.error('Please fill in all fields!')
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) return toast.error('Please enter a valid email address!');
        if (password.length > 128) return toast.error('Password cannot exceed 128 characters.');

        const usersUrl = 'http://localhost:5050/users';
        let users = []

        // get all users data first
        try {
            const res = await fetch(usersUrl);
            if (!res.ok) throw new Error('Failed to create the user account!')
            const data = await res.json();
            users = data

        } catch (e) {
            console.error('Error creating an account:', e);
            toast.error('Error creating an account.')
            setIsSubmitting(false);
            return;
        };

        let foundUser = users.find((user) => user.email.trim().toLowerCase() === userData.email.trim().toLowerCase());
        // account not found (user incorrect email/password for seu)
        if (!foundUser) return toast.error('Incorrect email or password. Please try again.');

        if (foundUser.password !== userData.password) {
            handleFailedLogin()
            return;
        }

        const timeStamp = new Date().toISOString();
        const payload = {
            ...userData,
            created: timeStamp,
            lastModified: timeStamp
        };
        try {
            setIsSubmitting(true)

            const res = await fetch(usersUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('Failed to create the user account!')
            toast.success('Created your account successfully!')
            setIsSubmitting(false);

        } catch (e) {
            console.error('Error creating an account:', e);
            toast.error('Error creating an account.')
            setIsSubmitting(false);
            return;
        };
        navigate('/')
    };

    const handleFailedLogin = () => {
        let attempts = failedAttempts + 1;

        setFailedAttempts(attempts);

        if (attempts >= 5) {
            setCountdown(60);
            setFailedAttempts(0);
            toast.error('Too many failed attempts. Please wait for 1 minute.');
            return;
        }
        toast.error('Incorrect password. Please try again.')
    };

    return (
        <div className="signup-container">
            <div className="signup-form-container">
                <div className='logo-image-container'>
                    <img src={Logo} alt="logo image" />
                </div>
                <form>
                    {/* heading */}
                    <div className='form-header-container'>
                        <span>
                            Login
                        </span>
                    </div>

                    {/* email + password */}
                    <div className='label-input-container'>
                        <div className='input-container'>
                            <label htmlFor="email">Email</label>
                            <input type="email" id='email' name='email' onChange={handleChange} placeholder='Enter an email address' required />
                        </div>
                        <div className='input-container'>
                            <div className='password-container'>
                                <div>
                                    <label htmlFor="password">Password</label>
                                </div>
                                <div className='input-btn-container'>
                                    <div>
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            id="password"
                                            name='password'
                                            onChange={handleChange}
                                            placeholder='Enter a password'
                                            required
                                        />
                                    </div>
                                    <div>
                                        <PasswordButton showPassword={showPassword} setShowPassword={setShowPassword} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='signup-btn-container'>
                        <SubmitFormButton
                            onClick={(e) => handleFormSubmit(e)}
                            btnTxt={countdown > 0 ? `Try again in ${countdown}` : 'Login'}
                            disabled={countdown > 0 || isSubmitting}
                        />
                    </div>
                </form>

                <div className='footer-container'>
                    <span>Don't have an account?</span>
                    <button onClick={() => navigate('/signup')}>Create account</button>
                </div>
            </div >
        </div >
    )
}
export default Login;