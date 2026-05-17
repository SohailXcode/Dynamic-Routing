import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="container">

      <h1>Student Portal</h1>

      <div className="buttons">

        <button
          onClick={() => navigate("/student/1")}
        >
          Student 1
        </button>

        <button
          onClick={() => navigate("/student/2")}
        >
          Student 2
        </button>

        <button
          onClick={() => navigate("/student/3")}
        >
          Student 3
        </button>

      </div>

    </div>
  );
}

export default Home;