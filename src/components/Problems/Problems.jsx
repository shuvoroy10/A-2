import { use } from "react";
import Problem from "../Problem/Problem";
import { toast } from "react-toastify";

const Problems = ({
  problemsPromise,
  setInProgress,
  inProgress,
  resolve,
  setResolve,
}) => {
  const resolvedIds = resolve.map((r) => r.id);
  const problems = use(problemsPromise);
  const handleComplete = (task) => {
    toast("✅ Complete");
    setResolve([...resolve, task]);
    setInProgress(inProgress.filter((t) => t.id !== task.id));
  };
  return (
    <div className="m-3 lg:m-20">
      <div className="container mx-auto flex flex-col-reverse lg:flex-row gap-10">
        <div className="w-full lg:w-[75%]">
          <h1 className="pl-3 pb-3 text-2xl">Customer Tickets</h1>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {problems
              .filter((problem) => !resolvedIds.includes(problem.id))
              .map((problem) => (
                <Problem
                  key={problem.id}
                  problem={problem}
                  inProgress={inProgress}
                  setInProgress={setInProgress}
                ></Problem>
              ))}
          </div>
        </div>
        <div className="w-full lg:w-[25%] space-y-3 m-3 lg:m-0">
          <div className="shadow-xl/30 p-5 rounded-2xl">
            <h2 className="text-2xl">Task Status</h2>

            {inProgress.map((task, index) => (
              <div key={index} className="shadow-xl/30 flex flex-col gap-3 p-4">
                <div className="flex justify-between">
                    <h3 className="text-xl">{task.title}</h3>
                    <p>#{task.id}</p>
                </div>
                <button
                  onClick={() => handleComplete(task)}
                  className="bg-green-600 text-white w-full text-xl"
                >
                  Complete
                </button>
              </div>
            ))}
          </div>
          <div>
            <h2 className="text-2xl">Resolved Task</h2>
            {resolve.map((resolveTask, index) => (
              <div
                key={index}
                className="bg-green-100 flex flex-col gap-3 p-4 my-2"
              >
                
                <div className="flex justify-between items-center">
                    <h3>{resolveTask.title}</h3>
                    <p>#{resolveTask.id}</p>
                </div>
                <div className="text-green-700 flex items-center"><i className="fa-solid fa-check"></i><p>Complete</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Problems;
