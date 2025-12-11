'use client'
import toast from "react-hot-toast";

export default function HomePage() {

    const handleClick = () => {
        toast.success("Hello World!");
    }

    return (
        <div>
            <h1>Hello, world!</h1>
            <button onClick={handleClick}>Показать Toast</button>
        </div>
    )
}