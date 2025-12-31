import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { HealthContext } from "../context/HealthContext";

const API = "http://localhost:5000/api/activities";

function Dashboard() {
  const [activities, setActivities] = useState([]);

  // Add form
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");

  // Edit state
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    type: "",
    date: "",
    duration: "",
    notes: "",
  });

  const { activityCount, setActivityCount } = useContext(HealthContext);

  const token = localStorage.getItem("token");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const loadActivities = async () => {
    const res = await axios.get(API, authConfig);
    setActivities(res.data);
    setActivityCount(res.data.length);
  };

  useEffect(() => {
    if (!token) {
      window.location.href = "/auth";
      return;
    }
    loadActivities();
    // eslint-disable-next-line
  }, []);

  const handleAdd = async () => {
    if (type.trim() === "" || date.trim() === "" || duration.trim() === "") {
      alert("Please fill activity type, date and duration.");
      return;
    }

    await axios.post(
      API,
      { type, date, duration: Number(duration), notes },
      authConfig
    );

    setType("");
    setDate("");
    setDuration("");
    setNotes("");

    loadActivities();
  };

  const handleRemove = async (id) => {
    await axios.delete(`${API}/${id}`, authConfig);
    loadActivities();
  };

  // Start editing a row
  const startEdit = (act) => {
    setEditingId(act.id);
    setEditForm({
      type: act.type,
      date: String(act.date).slice(0, 10),
      duration: act.duration,
      notes: act.notes || "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ type: "", date: "", duration: "", notes: "" });
  };

  const saveEdit = async (id) => {
    if (
      editForm.type.trim() === "" ||
      editForm.date.trim() === "" ||
      String(editForm.duration).trim() === ""
    ) {
      alert("type, date, duration are required");
      return;
    }

    await axios.put(
      `${API}/${id}`,
      {
        type: editForm.type,
        date: editForm.date,
        duration: Number(editForm.duration),
        notes: editForm.notes,
      },
      authConfig
    );

    cancelEdit();
    loadActivities();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/auth";
  };

  return (
    <div className="page-shell">
      <div className="dashboard-top" style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h2>HealthTrack Dashboard</h2>
          <p>Log your daily wellness activities.</p>
          <p>Total activities: {activityCount}</p>
        </div>
        <button className="btn-outline" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Add form */}
      <div style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
        <input
          type="text"
          value={type}
          onChange={(e) => setType(e.target.value)}
          placeholder="Activity type (e.g. Walking, Gym)"
        />
        <br />

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <br />

        <input
          type="number"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="Duration in minutes"
        />
        <br />

        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Notes (optional)"
        />
        <br />

        <button onClick={handleAdd}>Add Activity</button>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Date</th>
            <th>Duration (min)</th>
            <th>Notes</th>
            <th style={{ width: 220 }}>Action</th>
          </tr>
        </thead>

        <tbody>
          {activities.map((act) => {
            const isEditing = editingId === act.id;

            return (
              <tr key={act.id}>
                <td>
                  {isEditing ? (
                    <input
                      value={editForm.type}
                      onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                    />
                  ) : (
                    act.type
                  )}
                </td>

                <td>
                  {isEditing ? (
                    <input
                      type="date"
                      value={editForm.date}
                      onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                    />
                  ) : (
                    String(act.date).slice(0, 10)
                  )}
                </td>

                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={editForm.duration}
                      onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })}
                    />
                  ) : (
                    act.duration
                  )}
                </td>

                <td>
                  {isEditing ? (
                    <input
                      value={editForm.notes}
                      onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                    />
                  ) : (
                    act.notes
                  )}
                </td>

                <td>
                  {isEditing ? (
                    <>
                      <button onClick={() => saveEdit(act.id)}>Save</button>{" "}
                      <button onClick={cancelEdit}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(act)}>Edit</button>{" "}
                      <button onClick={() => handleRemove(act.id)}>Remove</button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}

          {activities.length === 0 && (
            <tr>
              <td colSpan="5">No activities yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
