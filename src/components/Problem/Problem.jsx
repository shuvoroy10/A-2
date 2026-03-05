import { toast } from "react-toastify";

const Problem = ({ problem, setInProgress, inProgress,}) => {
  const handleProblemsClick = () => {
    toast("In Progress")
    setInProgress([...inProgress, problem])
    

  }
  return (
    <div onClick={handleProblemsClick} className=" bg-white shadow-xl">
      <div className="flex justify-between items-center px-4">
        <h2 className="text-xl font-bold text-black">{problem.title}</h2>
        <div
          className={`flex items-center p-2 ${
            problem.status === "Open"
              ? "bg-green-200 rounded-2xl"
              : "bg-yellow-200 rounded-2xl"
          }`}
        >
          <div
            className={`${
              problem.status === "Open"
                ? "w-[10px] h-[10px] bg-green-600 mr-2 rounded-full"
                : "w-[10px] h-[10px] bg-yellow-600 mr-2 rounded-full"
            }`}
          ></div>
          {problem.status}
        </div>
      </div>
      <p className="p-4 text-black">{problem.description}</p>
      <div className="flex justify-between items-center p-4">
        <h2>#{problem.id}</h2>
        <h2
          className={`${problem.priority === "High" && "text-red-500"} ${
            problem.priority === "Medium" && "text-yellow-500"
          } ${problem.priority === "Low" && "text-green-500"}`}
        >
          {problem.priority}
        </h2>
        <span>{problem.customer}</span>
        <span>
          <i className="fa-solid fa-calendar-week"></i>
          {problem.createdAt}
        </span>
      </div>
    </div>
  );
};

export default Problem;
