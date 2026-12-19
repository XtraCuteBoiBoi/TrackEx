import './SignUp.css'

const SignUp = () => {
    return (
        <div className="signup-container">
            <div className="signup-form-container">
                <form>
                    {/* heading */}
                    <div className='form-header-container'>
                        <span>
                            Sign Up
                        </span>
                    </div>

                    {/* email + password */}
                    <div className='label-input-container'>
                        <div className='input-container'>
                            <label htmlFor="username">Username</label>
                            <input type="text" required />
                        </div>
                        <div className='input-container'>
                            <label htmlFor="email">Email</label>
                            <input type="text" required />
                        </div>
                        <div className='input-container'>
                            <label htmlFor="password">Password</label>
                            <input type="password" required />
                        </div>
                    </div>

                    <div className='signup-btn-container'>
                        <button type="button">Sign Up</button>
                    </div>
                </form>
            </div>
        </div>
    )
};

export default SignUp;