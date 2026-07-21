import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Api, Api_Img } from './const/url'
import { Button } from '@mui/material'
import CostomModal from './components/shared/CostomModal'
import { Info } from './components/widget/Info'

export const App = () => {
    const [users, setUsers] = useState([])

    const [openAdd, setOpenAdd] = useState(false)
    const [openEdit, setOpenEdit] = useState(false)
    const [open, setOpen] = useState(false)

    const [inpName, setInpName] = useState("")
    const [inpDesc, setInpDesc] = useState("")
    const [inpImg, setInpImg] = useState(null)

    const [editName, setEditName] = useState("")
    const [editDesc, setEditDesc] = useState("")
    const [idx, setIdx] = useState(null)

    const [addImg, setAddImg] = useState(null)
    const [idxImg, setIdxImg] = useState(null)

    function handelClose() {
        setOpen(false)
    }

    async function getUser() {
        try {
            let { data } = await axios.get(Api)
            setUsers(data.data)
        } catch (error) {
            console.error(error)
        }
    }

    async function deleteUser(id) {
        try {
            await axios.delete(`${Api}?id=${id}`)
            getUser()
        } catch (error) {
            console.error(error)
        }
    }

    async function addUser() {
        let formdata = new FormData()
        formdata.append("Name", inpName)
        formdata.append("Description", inpDesc)
        for (let i = 0; i < inpImg.length; i++) {
            formdata.append("Images", inpImg[i])
        }
        try {
            await axios.post(Api, formdata)
            getUser()
            setOpenAdd(false)
            setInpName("")
            setInpDesc("")
            setInpImg(null)
        } catch (error) {
            console.error(error)
        }
    }

    async function editUser() {
        try {
            await axios.put(Api, { name: editName, description: editDesc, id: idx })
            getUser()
            setOpenEdit(false)
            setEditName("")
            setEditDesc("")
            setIdx(null)
        } catch (error) {
            console.error(error)
        }
    }

    const handleOpenEdit = (user) => {
        setEditName(user.name)
        setEditDesc(user.description)
        setIdx(user.id)
        setOpenEdit(true)
    }

    async function deleteImg(id) {
        try {
            await axios.delete(`${Api}/images/${id}`)
            getUser()
        } catch (error) {
            console.error(error)
        }
    }

    async function checkBox(id) {
        try {
            await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
            getUser()
        } catch (error) {
            console.error(error)
        }
    }

    async function addImages() {
        let formdata = new FormData()
        for (let i = 0; i < addImg.length; i++) {
            formdata.append("images", addImg[i])
        }
        try {
            await axios.post(`${Api}/${idxImg}/images`, formdata)
            getUser()
            setOpen(false)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => { getUser() }, [])

    return (
        <div className='min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans'>
            <div className='max-w-6xl mx-auto space-y-8'>

                <div className='bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
                    <div>
                        <h1 className='text-2xl font-bold text-slate-800 tracking-tight'>User Directory</h1>
                        <p className='text-xs text-slate-500 mt-1'>Manage your users, update details, and manage image galleries.</p>
                    </div>
                    <Button
                        variant='contained'
                        disableElevation
                        onClick={() => setOpenAdd(true)}
                        className='bg-indigo-600 hover:bg-indigo-700 normal-case text-sm font-semibold px-5 py-2.5 rounded-xl'
                    >
                        Add User +
                    </Button>
                </div>

                <CostomModal title={"Add User"} open={openAdd} handleClose={() => setOpenAdd(false)}>
                    <div className='flex flex-col gap-4 mt-2'>
                        <div>
                            <label className='block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1'>Name</label>
                            <input
                                value={inpName}
                                onChange={(e) => setInpName(e.target.value)}
                                className='w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all'
                                type="text"
                                placeholder='Name'
                            />
                        </div>
                        <div>
                            <label className='block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1'>Description</label>
                            <input
                                value={inpDesc}
                                onChange={(e) => setInpDesc(e.target.value)}
                                className='w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all'
                                type="text"
                                placeholder='Desc'
                            />
                        </div>
                        <div>
                            <label className='block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1'>Images</label>
                            <input
                                multiple
                                onChange={(e) => setInpImg(e.target.files)}
                                className='w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 border border-slate-200 rounded-xl p-1 cursor-pointer'
                                type="file"
                            />
                        </div>
                        <Button
                            onClick={addUser}
                            variant='contained'
                            disableElevation
                            className='bg-indigo-600 hover:bg-indigo-700 normal-case py-2.5 rounded-xl font-semibold mt-2'
                        >
                            Save
                        </Button>
                    </div>
                </CostomModal>

                <CostomModal title={"Edit User"} open={openEdit} handleClose={() => setOpenEdit(false)}>
                    <div className='flex flex-col gap-4 mt-2'>
                        <div>
                            <label className='block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1'>Name</label>
                            <input
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className='w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all'
                                type="text"
                                placeholder='EditName'
                            />
                        </div>
                        <div>
                            <label className='block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1'>Description</label>
                            <input
                                value={editDesc}
                                onChange={(e) => setEditDesc(e.target.value)}
                                className='w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all'
                                type="text"
                                placeholder='EditDesc'
                            />
                        </div>
                        <Button
                            onClick={editUser}
                            variant='contained'
                            disableElevation
                            className='bg-indigo-600 hover:bg-indigo-700 normal-case py-2.5 rounded-xl font-semibold mt-2'
                        >
                            Update
                        </Button>
                    </div>
                </CostomModal>

                <CostomModal title={"Add Images"} open={open} onChange={handelClose}>
                    <div className='flex flex-col gap-4 mt-2'>
                        <div>
                            <label className='block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1'>Select Files</label>
                            <input
                                className='w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 border border-slate-200 rounded-xl p-1 cursor-pointer'
                                type="file"
                                onChange={(e) => setAddImg(e.target.files)}
                                multiple
                                name=""
                                id=""
                            />
                        </div>
                        <Button
                            variant='contained'
                            disableElevation
                            onClick={addImages}
                            className='bg-indigo-600 hover:bg-indigo-700 normal-case py-2.5 rounded-xl font-semibold mt-2'
                        >
                            Add
                        </Button>
                    </div>
                </CostomModal>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {users.map((el) => (
                        <div
                            key={el.id}
                            className='bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden'
                        >
                            <div className='p-5 space-y-4'>
                                <div className='space-y-1.5'>
                                    <span className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>Gallery</span>
                                    {el.images && el.images.length > 0 ? (
                                        <div className='grid grid-cols-3 gap-2 max-h-36 overflow-y-auto p-1.5 bg-slate-50 rounded-xl border border-slate-100'>
                                            {el.images.map((img, index) => (
                                                <div key={index} className='relative group aspect-square rounded-lg overflow-hidden bg-slate-200'>
                                                    <img
                                                        src={`${Api_Img}${img.imageName}`}
                                                        alt=""
                                                        className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-200'
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => deleteImg(img.id)}
                                                        className='absolute top-1 right-1 z-10 flex items-center justify-center w-5 h-5 p-0 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-xs transition-colors'
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className='h-24 flex items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-200 text-xs text-slate-400'>
                                            No Images
                                        </div>
                                    )}
                                </div>

                                <div className='space-y-1'>
                                    <div className='flex items-center justify-between gap-2'>
                                        <h1 className='text-lg font-bold text-slate-800 truncate'>{el.name}</h1>
                                        <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${el.isCompleted ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' : 'bg-slate-100 text-slate-600 border border-slate-200/60'
                                            }`}>
                                            {el.isCompleted ? "Active" : "Inactive"}
                                        </span>
                                    </div>
                                    <p className='text-sm text-slate-500 line-clamp-2 leading-relaxed'>{el.description}</p>
                                </div>
                            </div>

                            <div className='bg-slate-50/80 px-4 py-3 border-t border-slate-100 flex items-center justify-between gap-2'>
                                <div className='flex items-center gap-1 flex-wrap'>
                                    <Button
                                        color='error'
                                        size="small"
                                        onClick={() => deleteUser(el.id)}
                                        className='text-xs font-medium min-w-0 px-2 py-1 rounded-lg'
                                    >
                                        Delete
                                    </Button>
                                    <Button
                                        size="small"
                                        onClick={() => handleOpenEdit(el)}
                                        className='text-xs font-medium text-slate-700 min-w-0 px-2 py-1 rounded-lg'
                                    >
                                        Edit
                                    </Button>
                                    <Info user={el} />
                                    <Button
                                        size="small"
                                        onClick={() => { setOpen(true); setIdxImg(el.id) }}
                                        className='text-xs font-medium text-indigo-600 min-w-0 px-2 py-1 rounded-lg'
                                    >
                                        +Img
                                    </Button>
                                </div>

                                <input
                                    checked={el.isCompleted}
                                    onChange={() => checkBox(el.id)}
                                    type="checkbox"
                                    className='w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer accent-indigo-600'
                                />
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default App