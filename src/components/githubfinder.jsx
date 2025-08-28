
import { useEffect, useState } from 'react'
import './githubfinder.css'
import axios from 'axios'
function Githubfinder() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");

  const fetchData = async () => {
    if (!username) return;
    try {
      const response = await axios.get(`https://api.github.com/users/${username}`);
      setUserData(response.data);
      setError("");
    } catch (err) {
      setError("User not found 😢");
      setUserData(null);
    }
  };

  return (
    <div className="container">
      <h1>GitHub Profile Finder</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={fetchData}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {userData && (
        <div className="profile-card">
          <img src={userData.avatar_url} alt="Profile" className="avatar" />
          <h2>{userData.name || userData.login}</h2>
          <p className="bio">{userData.bio || "No bio available"}</p>
          <p><strong>Location:</strong> {userData.location || "Unknown"}</p>
          <div className="stats">
            <p><strong>Repos:</strong> {userData.public_repos}</p>
            <p><strong>Followers:</strong> {userData.followers}</p>
            <p><strong>Following:</strong> {userData.following}</p>
          </div>
          <a href={userData.html_url} target="_blank" rel="noreferrer" className="profile-link">
            View on GitHub
          </a>
        </div>
      )}
    </div>
  );
}
export default Githubfinder
