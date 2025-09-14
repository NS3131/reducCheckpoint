const AddTask = () => {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();
  const handleAdd = () => {
    if (description.trim()) {
      dispatch(addTask(description));
      setDescription("");
    }
  };
  return (
    <div>
    
    </div>
  );
};


export default AddTask;