import React, { useEffect } from 'react'
import { useRef } from 'react'
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';
const Manager = () => {

    const ref = useRef()
    const passwordRef = useRef()
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])
    const getpasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        let passwordsArray;
        setpasswordArray((passwords));
        console.log(passwords)
    }
    useEffect(() => {
        getpasswords()
    }, [])

    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes("icons/eyecross.png")) {
            ref.current.src = "icons/eye.png"
            passwordRef.current.type = "password"
            return;
        } else {
            ref.current.src = "icons/eyecross.png"
            passwordRef.current.type = "text"
        }
    }
    const savePassword = async () => {
        //If any such id exist in the database deleted
        //   await  fetch("http://localhost:3000/deletepassword", {
        //         method: "DELETE",
        //         headers: { 
        //             "Content-Type": "application/json"
        //         },
        //         body: JSON.stringify({ id: form.id })
        //     })
        if (form.site.length > 3) {
            setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            await  fetch("http://localhost:3000/addpassword", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ ...form, id: uuidv4() })
            })
            // localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            // console.log([...passwordArray, form]);
            setForm({ site: "", username: "", password: "" })
            toast('Password saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        } else {
            console.log()
            toast('Password must be at least 3 characters long!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });

        }
    }
    const deletePassword = async (id) => {
        let c = confirm("Are you sure you want to delete this password?")
        if (!c) return;
        console.log("deleting password with id: ", id);
        setpasswordArray(passwordArray.filter((item) => item.id !== id))
           let res = await  fetch("http://localhost:3000/deletepassword", {
                method: "DELETE",
                headers: { 
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id })
            })
        // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter((item) => item.id !== id)))
        toast('Password deleted!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }
    const editPassword = (id) => {
        console.log("editing password with id: ", id);
        setForm({ ...passwordArray.filter((item) => item.id === id)[0], id  })
        setpasswordArray(passwordArray.filter((item) => item.id !== id))

        //     // localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]))
        //     // console.log([...passwordArray, form]);

    }
    const handlechange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition="Bounce"
            />
            {/* Same as */}
            <ToastContainer />

            <div className=" p-2 w-full max-w-6xl mx-auto  md:p-0 md:mycontainer min-h-[84vh]" >
                <h1 className='text-4xl text font-bold text-center'> <span className="text-green-700">&lt;</span>
                    Pass
                    <span className="text-green-500">OP/&gt;</span></h1>
                <p className='text-green-700 text-lg text-center'>Your Own Password Manager</p>
                <div className=' flex flex-col py-3 text  text-black gap-6 items-center'>
                    <input value={form.site} onChange={handlechange} className='rounded-full border border-green-600 w-full p-3 py-1' type="text" name='site' id='site' placeholder='Enter Website URL' />
                    <div className="flex flex-col md:flex-row w-full justify-between gap-3" >
                        <input value={form.username} onChange={handlechange} placeholder='Enter Username' className='rounded-full border border-green-600 w-full p-3 py-1' type="text" name='username' id='username' />
                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handlechange} placeholder='Enter Password' className='rounded-full border border-green-600 w-full p-3 py-1' type="password" name='password' id='' />
                            <span className='absolute right-0 top-[50%] translate-y-[-50%] p-1 cursor-pointer' onClick={showPassword}>
                                <img ref={ref} className='p-1' width={25} src="icons/eye.png" alt="" />
                            </span>
                        </div>
                    </div>

                    <button onClick={savePassword} className='flex justify-center items-center bg-green-400 hover:bg-green-300 hover:cursor-pointer px-7 border border-green-900 py-2 rounded-full w-fit gap-2'> <lord-icon
                        src="https://cdn.lordicon.com/tsrgicte.json"
                        trigger="hover">
                    </lord-icon>
                        Save Password</button>
                </div>
                <div className="passwords">
                    <h2 className='text-2xl font-bold py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div className='text-center py-4'>No passwords to show</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden mb-10">
                        <thead className='bg-green-800 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='py-2 border border-white text-center'>
                                        <div className='flex items-center justify-center '>
                                            <a href={item.site} target='_blank'>{item.site}</a>
                                            <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.site) }}>
                                                <lord-icon
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover" >
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center'>
                                        <div className='flex items-center justify-center '>
                                            <span>{item.username}</span>
                                            <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.username) }}>
                                                <lord-icon
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover" >
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center'>
                                        <div className='flex items-center justify-center '>
                                            <span>{"*".repeat(item.password.length)}</span>
                                            <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.password) }}>
                                                <lord-icon
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover" >
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='justify-center py-2 border border-white text-center'>
                                        <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon>
                                        </span>
                                        <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/skkahier.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon>
                                        </span>
                                    </td>
                                </tr>

                            })}
                        </tbody>
                    </table>
                    }
                </div>
            </div>

        </>
    )
}

export default Manager
