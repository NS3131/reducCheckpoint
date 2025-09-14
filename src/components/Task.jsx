const Task = () => {
    const description ="complete the redux project";
    const isDone = false;
    return (
    <div className="border p-4 rounded">
        <input type="checkbox" checked={isDone} readOnly />
        <p>{description}</p>
        {/* <button>Edit</button> */}
    </div>
    );
};

export default Task;
