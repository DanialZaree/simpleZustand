export const createSquare = (set,get) => ({
    square: () => set((state) => ({count: state.count * state.count})),
    radical: () => set((state) => ({count: Math.sqrt(state.count)})),
})