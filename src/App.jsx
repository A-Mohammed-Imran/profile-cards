import { useEffect, useState } from "react";
import "./App.css";
import UserCard from "./components/UserCard";

const INITIAL_VISIBLE = 6;

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://randomuser.me/api/?results=12");
      if (!response.ok) {
        throw new Error("Failed to load users.");
      }
      const data = await response.json();
      setUsers(data.results);
    } catch (fetchError) {
      console.error("Failed to fetch users:", fetchError);
      setError("Could not load users. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
    const email = user.email.toLowerCase();
    const searchValue = query.trim().toLowerCase();

    return (
      fullName.includes(searchValue) || email.includes(searchValue)
    );
  });

  const visibleUsers = filteredUsers.slice(0, visibleCount);

  const handleSearch = (event) => {
    setQuery(event.target.value);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const handleLoadMore = () => {
    setVisibleCount((current) => current + INITIAL_VISIBLE);
  };

  const handleRefresh = () => {
    setQuery("");
    setVisibleCount(INITIAL_VISIBLE);
    fetchUsers();
  };

  const handleViewProfile = (user) => {
    setSelectedUser(user);
  };

  const closeModal = () => {
    setSelectedUser(null);
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1>User Profile Cards</h1>
        <p>Simple React cards from public API data.</p>
      </header>

      <div className="app__controls">
        <input
          className="app__search"
          type="text"
          placeholder="Search by name or email"
          value={query}
          onChange={handleSearch}
        />
      </div>

      {loading && <p className="app__status">Loading users...</p>}

      {!loading && error && (
        <p className="app__status app__status--error">{error}</p>
      )}

      {!loading && !error && (
        <>
          {filteredUsers.length === 0 ? (
            <p className="app__status">No users match your search.</p>
          ) : (
            <>
              <section className="card-grid">
                {visibleUsers.map((user) => (
                  <UserCard
                    key={user.login.uuid}
                    image={user.picture.large}
                    name={`${user.name.first} ${user.name.last}`}
                    email={user.email}
                    username={user.login.username}
                    onView={() => handleViewProfile(user)}
                  />
                ))}
              </section>

              <div className="app__actions">
                {visibleUsers.length < filteredUsers.length && (
                  <button
                    className="app__load-more"
                    type="button"
                    onClick={handleLoadMore}
                  >
                    Load More
                  </button>
                )}
                <button
                  className="app__refresh"
                  type="button"
                  onClick={handleRefresh}
                >
                  Refresh
                </button>
              </div>
            </>
          )}
        </>
      )}

      {selectedUser && (
        <div className="modal">
          <div className="modal__content">
            <img
              className="modal__image"
              src={selectedUser.picture.large}
              alt={`${selectedUser.name.first} ${selectedUser.name.last} profile`}
            />
            <h2 className="modal__name">
              {selectedUser.name.first} {selectedUser.name.last}
            </h2>
            <p className="modal__detail">@{selectedUser.login.username}</p>
            <p className="modal__detail">{selectedUser.email}</p>
            <button className="modal__button" type="button" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
