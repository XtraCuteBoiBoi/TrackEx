import { FaEye, FaEyeSlash } from "react-icons/fa6";

const PasswordButton = ({ showPassword, setShowPassword }) => {
    const handleShowPassword = () => {
        setShowPassword(!showPassword)
    }

    return (
        <button type="button" onClick={handleShowPassword}>
            {showPassword ? <FaEye /> : <FaEyeSlash />}
        </button>
    )
};

export default PasswordButton;