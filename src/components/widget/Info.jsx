import React, { useState } from 'react'
import CostomModal from '../shared/CostomModal'
import { Button } from '@mui/material'
import { Api_Img } from '../../const/url'

export const Info = ({ user }) => {
    const [infoOpen, setInfoOpen] = useState(false)

    return (
        <>
            <CostomModal title={`User Details`} open={infoOpen} handleClose={() => setInfoOpen(false)}>
                <div className="flex flex-col gap-4">
                    <div className="space-y-1.5">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Images</span>
                        {user.images && user.images.length > 0 ? (
                            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1.5 border border-slate-200/80 rounded-xl bg-slate-50">
                                {user.images.map((img) => (
                                    <img 
                                        key={img.id} 
                                        src={`${Api_Img}${img.imageName}`} 
                                        alt={user.name} 
                                        className="w-full h-28 object-cover rounded-lg shadow-sm border border-slate-200"
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="p-4 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
                                No images available for this user.
                            </div>
                        )}
                    </div>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                        <div>
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Name</span>
                            <h2 className="text-base font-bold text-slate-800">{user.name}</h2>
                        </div>
                        <div>
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Description</span>
                            <p className="text-sm text-slate-600 leading-relaxed">{user.description}</p>
                        </div>
                        <div>
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Status</span>
                            <span className={`inline-block mt-1 px-2.5 py-0.5 text-xs font-medium rounded-full ${
                                user.isCompleted ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-700'
                            }`}>
                                {user.isCompleted ? "Active" : "Inactive"}
                            </span>
                        </div>
                    </div>
                </div>
            </CostomModal>

            <Button 
                size="small"
                onClick={() => setInfoOpen(true)}
                className="text-xs font-medium text-slate-600 min-w-0 px-2.5 py-1 rounded-lg"
            >
                Info
            </Button>
        </>
    )
}