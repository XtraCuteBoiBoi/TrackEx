import './SignUp.css'
import { useState } from 'react';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import Logo from '../assets/logo.png'
import PasswordButton from '../components/PasswordButton';
import SubmitFormButton from '../components/SubmitFormButton'



const SignUp = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [userData, setUserData] = useState({
        username: "",
        email: "",
        password: ""
    });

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
        let { username, email, password } = userData;

        if (!username || !email.trim() || !password.trim()) return toast.error('Please fill in all fields!')
        if (username.length > 50) return toast.error('Too many characters for a username. Please shorten to less than or equal to 50 characters');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) return toast.error('Please enter a valid email address!');
        if (password.length <= 4) return toast.error('Too short for a password. Please add at least 5 characters to strengthen your password.')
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
        if (foundUser) return toast.error('Email address already exists!');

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
            navigate('/login')

        } catch (e) {
            console.error('Error creating an account:', e);
            toast.error('Error creating an account.')
            setIsSubmitting(false);
            return;
        };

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
                            Create an account
                        </span>
                    </div>

                    {/* username + email + password */}
                    <div className='label-input-container'>
                        <div className='input-container'>
                            <label htmlFor="username">Username</label>
                            <input type="text" id='username' name='username' onChange={handleChange} placeholder='Enter an username' required />
                        </div>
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
                        <SubmitFormButton onClick={(e) => handleFormSubmit(e)} btnTxt={'Sign Up'} disabled={isSubmitting} />
                    </div>
                </form>

                <div className='footer-container'>
                    <span>Already have an account?</span>
                    <button onClick={() => navigate('/login')}>Login</button>
                </div>
            </div >
        </div >
    )
};

export default SignUp;