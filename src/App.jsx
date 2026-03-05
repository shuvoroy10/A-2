import Footer from "./components/Footer/Footer";
import Problems from "./components/Problems/Problems";
import Navbar from "./components/Navbar/Navbar";
import Processing from "./components/Processing/Processing";
import { Suspense, useState } from "react";
import { ToastContainer } from "react-toastify";
import Spiner from "./components/Spiner/Spiner";

const fetchProblems = async () => {
  const res = await fetch("/problems.json");
  return res.json();
};
const problemsPromise = fetchProblems();

function App() {
  const [resolve, setResolve] = useState([]);
  const [inProgress, setInProgress] = useState([]);

  return (
    <>
      <Suspense
        fallback={<Spiner/>}
      >
        <Navbar/>
        <Processing inProgress={inProgress} resolve={resolve}></Processing>
        <Problems
          problemsPromise={problemsPromise}
          inProgress={inProgress}
          setInProgress={setInProgress}
          resolve={resolve}
          setResolve={setResolve}
        ></Problems>
        <Footer/>
      </Suspense>
      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
