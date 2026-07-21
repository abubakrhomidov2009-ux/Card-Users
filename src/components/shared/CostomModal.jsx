import React from "react";
import { Dialog, DialogContent, DialogTitle } from "@mui/material";

const CostomModal = ({ title, children, handleClose, onChange, open }) => {
    const onCloseHandler = handleClose || onChange;

    return (
        <Dialog
            open={open}
            onClose={onCloseHandler}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            role="alertdialog"
            PaperProps={{
                className: "rounded-2xl shadow-xl w-full max-w-md p-2 bg-white",
            }}
        >
            <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-slate-100">
                <DialogTitle id="alert-dialog-title" className="p-0 text-lg font-bold text-slate-800">
                    {title}
                </DialogTitle>
                <button
                    onClick={onCloseHandler}
                    className="text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-full hover:bg-slate-100 text-sm font-semibold"
                >
                    ✕
                </button>
            </div>
            <DialogContent className="pt-4 pb-6 px-4">
                {children}
            </DialogContent>
        </Dialog>
    );
};

export default CostomModal;