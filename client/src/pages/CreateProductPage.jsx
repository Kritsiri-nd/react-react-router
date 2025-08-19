import CreateProductForm from "../components/CreateProductForm";
import { useNavigate } from "react-router-dom";
function CreateProductPage() {
  const navigate = useNavigate();

  const handleBackHome = () => {
    navigate("/");
  };
  return (
    <div>
      <h1>Create Product Page</h1>
      <CreateProductForm />
      <button onClick={handleBackHome}>Back to Home</button>
    </div>
  );
}

export default CreateProductPage;
