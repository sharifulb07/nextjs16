"use client"
import { UseSelector, useDispatch, useSelector } from "react-redux";
import type { RootState, appDispatch } from "@/lib/store";
import { increment, decrement, reset } from "@/lib/feature/CounterSlice";

export default function CounterPage(){
    const dispatch=useDispatch<appDispatch>();
    const count=useSelector((state:RootState)=>state.value)


    return(
        <div className="flex flex-col justify-center gap-5 items-center">
            <h2>Welcome come to React -Redux example </h2>
            <p className="text-3xl text-blue-700">{count}</p>
            <button className="px-4 py-3 bg-amber-600 text-white rounded-3xl text-3xl" onClick={()=>dispatch(increment())}>+</button>
            <button className="px-4 py-3 bg-amber-600 text-white rounded-3xl text-3xl" onClick={()=>dispatch(decrement())}>-</button>
            <button className="px-4 py-3 bg-amber-600 text-white rounded-3xl text-3xl" onClick={()=>dispatch(reset())}>0</button>

        </div>
    )
}