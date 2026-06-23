"use client";

import { useState } from "react";

interface Student {
  id: number;
  name: string;
  grade: string;
  club: string;
  email: string;
  gpa: string;
  enrolledDate: string;
}

const initialStudents: Student[] = [
  {
    id: 1,
    name: "Juan Dela Cruz",
    grade: "Grade 12",
    club: "STEM Scholar",
    email: "juan.delacruz@school.edu",
    gpa: "3.85",
    enrolledDate: "September 2023",
  },
  {
    id: 2,
    name: "Maria Santos",
    grade: "Grade 11",
    club: "Debate Team",
    email: "maria.santos@school.edu",
    gpa: "3.92",
    enrolledDate: "September 2022",
  },
  {
    id: 3,
    name: "Pedro Reyes",
    grade: "Grade 12",
    club: "Robotics Club",
    email: "pedro.reyes@school.edu",
    gpa: "3.78",
    enrolledDate: "August 2023",
  },
];

export default function StudentPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [editingStudent, setEditingStudent] = useState<number | null>(null);
  const [formData, setFormData] = useState<Partial<Student>>({});

  const handleView = (student: Student) => {
    setSelectedStudent(student);
    setEditingStudent(null);
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student.id);
    setFormData(student);
    setSelectedStudent(null);
  };

  const handleFormChange = (field: keyof Student, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    setStudents((prev) =>
      prev.map((s) => (s.id === editingStudent ? (formData as Student) : s))
    );
    setEditingStudent(null);
    setFormData({});
  };

  const handleCancel = () => {
    setEditingStudent(null);
    setFormData({});
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this student?")) {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    }
  };

  return (
    <main className="page-panel">
      <article>
        <p className="eyebrow">Student Directory</p>
        <h1 className="page-title">Manage Students</h1>
        <p className="page-copy">View, edit, or delete student profiles from the list below.</p>

        <div className="student-table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Grade</th>
                <th>Activity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.grade}</td>
                  <td>{student.club}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-view"
                        onClick={() => handleView(student)}
                      >
                        View
                      </button>
                      <button
                        className="btn-edit"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* View Modal */}
        {selectedStudent && (
          <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close"
                onClick={() => setSelectedStudent(null)}
              >
                ✕
              </button>
              <h2 className="modal-title">Student Details</h2>
              <div className="student-details">
                <div className="detail-row">
                  <span className="detail-label">Full Name</span>
                  <span className="detail-value">{selectedStudent.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email</span>
                  <span className="detail-value">{selectedStudent.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Grade Level</span>
                  <span className="detail-value">{selectedStudent.grade}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Activity</span>
                  <span className="detail-value">{selectedStudent.club}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">GPA</span>
                  <span className="detail-value">{selectedStudent.gpa}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Enrolled</span>
                  <span className="detail-value">{selectedStudent.enrolledDate}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {editingStudent && (
          <div className="modal-overlay" onClick={handleCancel}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={handleCancel}>
                ✕
              </button>
              <h2 className="modal-title">Edit Student</h2>
              <div className="edit-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name || ""}
                    onChange={(e) => handleFormChange("name", e.target.value)}
                    placeholder="Enter full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email || ""}
                    onChange={(e) => handleFormChange("email", e.target.value)}
                    placeholder="Enter email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="grade">Grade Level</label>
                  <input
                    id="grade"
                    type="text"
                    value={formData.grade || ""}
                    onChange={(e) => handleFormChange("grade", e.target.value)}
                    placeholder="e.g., Grade 12"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="club">Activity</label>
                  <input
                    id="club"
                    type="text"
                    value={formData.club || ""}
                    onChange={(e) => handleFormChange("club", e.target.value)}
                    placeholder="e.g., STEM Scholar"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="gpa">GPA</label>
                  <input
                    id="gpa"
                    type="text"
                    value={formData.gpa || ""}
                    onChange={(e) => handleFormChange("gpa", e.target.value)}
                    placeholder="e.g., 3.85"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="enrolledDate">Enrolled Date</label>
                  <input
                    id="enrolledDate"
                    type="text"
                    value={formData.enrolledDate || ""}
                    onChange={(e) => handleFormChange("enrolledDate", e.target.value)}
                    placeholder="e.g., September 2023"
                  />
                </div>

                <div className="form-actions">
                  <button className="btn-save" onClick={handleSave}>
                    Save Changes
                  </button>
                  <button className="btn-cancel" onClick={handleCancel}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </article>
    </main>
  );
}
