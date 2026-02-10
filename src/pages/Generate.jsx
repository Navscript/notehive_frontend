import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { BASE_URL } from "../config";

function Generate() {
  const { roomId } = useParams();
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch(`${BASE_URL}/notes/generate/${roomId}`);
        const data = await res.json();
        setOutput(data.output || "No questions generated.");
      } catch (err) {
        setOutput("Error generating questions");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [roomId]);

  return (
    <div className="container">
      <div className="card">
        <h2>Generated Questions & Answers</h2>

        {loading ? (
          <p>Generating questions using AI...</p>
        ) : (
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {output}
          </pre>
        )}
      </div>
    </div>
  );
}

export default Generate;
