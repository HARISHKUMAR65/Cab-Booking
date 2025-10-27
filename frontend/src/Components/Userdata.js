import { useEffect, useState } from "react";
import axios from "axios";

const baseurl = "http://localhost:8080/api/users";

export default function Userdata() {
    const [userdata, setUserdata] = useState([]);

    useEffect(() => {
        axios.get(baseurl).then((response) => {
            setUserdata(response.data);
        });
    }, []);

    return (
        <div>
            <h2>User Data</h2>
            <ul>
                {Array.isArray(userdata) && userdata.map((user, idx) => (
                    <li key={user.id || idx}>
                        {JSON.stringify(user)}
                    </li>
                ))}
            </ul>
        </div>
    );
}


