import { useParams } from "react-router-dom";

function Team() {
  const { teamId } = useParams<{ teamId: string }>();

  return (
    <div>
      <h2>Chi tiết Team</h2>
      <p>ID của Team là: {teamId}</p>
    </div>
  );
}

export default Team;
