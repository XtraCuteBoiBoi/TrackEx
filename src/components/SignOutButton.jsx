import { useNavigate } from "react-router";

const SignOutButton = () => {
    const navigate = useNavigate()
    return (
        <button type='button' onClick={() => navigate('/login')}>Sign Out</button>
    );
};

export default SignOutButton;