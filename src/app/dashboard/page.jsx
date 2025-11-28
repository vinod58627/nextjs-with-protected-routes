"use client"

import { useRouter } from "next/navigation";
import { logout } from "../page";

const DashBoard = () => {
    const router = useRouter()
    const logouts = () => {
        logout()
        router.push("/")
    }
    return (
        <div>DashBoard<br />
            <button type="button" onClick={logouts}>Logout</button>
        </div>
    )
}

export default DashBoard