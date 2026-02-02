import { useState } from "react"



export default function Form() {

    const [email , setEmail] = useState("");
    const [error , setError] = useState("");

    const emailRegix = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(!emailRegix.test(email)){
            setError('Please provide a valid email address');
        }else{
            setEmail('');
            setError('');
        }
    }



return (
    <div>

        <form className="flex flex-col gap-9 md:flex-row md:gap-4 relative" onSubmit={handleSubmit}>
            <input value={email} onChange={(e)=> setEmail(e.target.value)} className={`border border-gray-300 rounded-4xl w-full md:w-88
            py-2 px-5 text-sm focus:outline-none ${error? "border border-red-400" : "border-gray-300"}`} type="text" placeholder="Your email address..." />
            {email&& (<p className="text-red-400 text-[10px] absolute top-10 left-4 italic">{error}</p>)}
            <button className="bg-blue-600 w-full py-2 md:w-36 text-sm rounded-3xl text-white cursor-pointer">Notify Me</button>
        </form>

        <div className="py-14">
            <img className="w-133 " src="./images/illustration-dashboard.png" alt="" />
        </div>

    </div>
)
}
