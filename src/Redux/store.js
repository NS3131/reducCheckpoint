import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./taskSlice";

export const store = configureStore({
    reducer: {
        tasks: taskReducer,
    },
}); 

// const initialState = {
//     tasks: [
//         {id: 1, description: "Task 1", isDone: false},
//         {id: 2, description: "Task 2", isDone: true},
//         {id: 3, description: "Task 3", isDone: false},
//         {id: 4, description: "Task 4", isDone: false},
//         {id: 5, description: "Task 5", isDone: true}
//     ];

