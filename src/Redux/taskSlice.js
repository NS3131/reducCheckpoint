import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({ 
    name: "tasks",
    initialState: {
        list: [],
    },
    reducers: {
        addTask: (state, action) => {
            state.list.push({
                id: Date.now(),
                description: action.payload,
                isDone: false,
            })
        },
        toggleTask: (state, action) => {
            const task = state.list.find(task => task.id === action.payload);
            if (task) {
                task.isDone = !task.isDone;
            }
        },
        editTask: (state, action) => {
            const task = state.list.find(task => task.id === action.payload.id);
            if (task) {
                task.description = action.payload.description;
            }
        },
    }
});

export const { addTask, toggleTask, editTask } = taskSlice.actions;
export default taskSlice.reducer;