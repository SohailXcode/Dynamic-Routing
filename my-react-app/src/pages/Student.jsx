import { useParams, useNavigate } from "react-router-dom";

function Student() {

  const { id } = useParams();

  const navigate = useNavigate();

  return (
    <div className="container">

      <h1>Student Profile</h1>

      <h2>Student ID: {id}</h2>

      <button
        onClick={() => navigate("/")}
      >
        Back To Home
      </button>

    </div>
  );
}

export default Student;