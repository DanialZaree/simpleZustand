import { create } from "zustand";
import { createCrement } from "./crement";
import { createSquare } from "./square";

export const useMyStore = create((set)=>({
    count:0,
    reset: () => set({count:0}),
    ...createCrement(set),
    ...createSquare(set),
}))