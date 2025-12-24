export default function Tasklist({ tasks }) {
    return (
        <ul>
            {tasks.map(task => (
                <li key={task.id}>{task.text}</li>
            ))}
        </ul>
    );
}