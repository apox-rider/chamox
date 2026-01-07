'use client'

import { Router, useRouter } from "next/router"
export default function Nav(){
    
    const router = useRouter();
    const goToHome=()=>{
        router.push("/")
    };
    const goToContacts=()=>{
        router.push("/contacts")
    };
    const goToAbout=()=>{
        router.push("/about")
    };
    return(
        <>
        <div>
            <button onClick={goToHome} className="">
                Home 
            </button>
        </div>
        <div>
            <button onClick={goToAbout} className="">
                About 
            </button>
        </div>
        <div>
            <button onClick={goToContacts} className="">
                Contacts 
            </button>
        </div>
        </>
    )
};