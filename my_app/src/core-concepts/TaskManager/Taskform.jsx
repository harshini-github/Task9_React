import { useState } from "react";

export default function Taskform({ addtask }) {
    const [value, setValue] = useState("");

    const handSubmit = (e) => {
        e.preventDefault();
        if(value.trim()){
        addtask(value);
        setValue("");
        }
        
    }

    return (
        <form onSubmit={handSubmit}>
            <input type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Add a Task"
            />
            <button type="submit">Submit</button>
        </form>
    );
}