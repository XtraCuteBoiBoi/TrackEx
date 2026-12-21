import { useSearchParams } from "react-router";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const UsernameButton = () => {
    const [searchParams] = useSearchParams()
    const userId = searchParams.get('id')
    const [user, setUser] = useState({})

    useEffect(() => {
        const loadUserData = async () => {
            try {
                const res = await fetch(`http://localhost:5050/users?id=${userId}`);
                if (!res.ok) throw new Error('Failed to fetch expenses')
                const data = await res.json();
                setUser(data[0])
            } catch (e) {
                console.error('Error fetching user data');
                toast.error('Error fetching user data')
            };
        }
        loadUserData();
    }, [userId])

    return (
        <button type="button">{user?.username}</button>
    )
};

export default UsernameButton;