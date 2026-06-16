import "./student.css";

export default function StudentPage() {
  return (
    <main className="student-container">
      <div className="student-box">
        <h1>Students</h1>
        <ol>
          <li>1. Juan Dela Cruz</li>
          <li>2. Maria Santos</li>
          <li>3. Pedro Reyes</li>
        </ol>
        <p className="profile-link">[View Student Profile]</p>
      </div>
    </main>
  );
}
