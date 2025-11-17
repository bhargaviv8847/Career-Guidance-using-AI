
import React, { useEffect, useState } from "react";
import api, { authHeader } from "../../services/api.js";
import { useAuth } from "../../services/auth.jsx";
import { Link } from "react-router-dom";

export default function Dashboard(){
  const { user } = useAuth();
  const [progress, setProgress] = useState([]);
  const [stats, setStats] = useState({});

  useEffect(()=>{
    api.get("/stats").then(setStats);
    if(user){ api.get("/me/progress", authHeader()).then(setProgress); }
  },[user]);

  return (
    <div className="container">
      <h2>Dashboard</h2>
      {!user ? <p>Please sign in to see your progress.</p> : (
        <div className="panel">
          <div>Lessons completed: {progress.length}</div>
          <div style={{marginTop:8}}>
            <Link className="btn gradA" to="/">Explore more roadmaps</Link>
          </div>
        </div>
      )}
      <div className="stats" style={{marginTop:16}}>
        <div className="stat"><div className="num">{stats.roadmaps ?? "-"}</div><div>Roadmaps</div></div>
        <div className="stat"><div className="num">{stats.lessons ?? "-"}</div><div>Lessons</div></div>
        <div className="stat"><div className="num">{stats.users ?? "-"}</div><div>Learners</div></div>
      </div>
    </div>
  )
}
