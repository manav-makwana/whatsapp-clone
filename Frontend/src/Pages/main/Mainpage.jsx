import "./Mainpage.css";
import api from "../../api/api";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MdDeleteOutline } from "react-icons/md";
import SearchBox from "../../components/SearchBox/SearchBox";
import { useSearchParams } from "react-router-dom";

export default function Mainpage() {
  const [alluser, setAlluser] = useState([]);
  const [allGroup, setAllGroup] = useState([]);
  const User = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [showPopup2, setShowPopup2] = useState(false);
  const [newContact, setNewContact] = useState({
    userName: "",
    number: "",
  });
  const [groupName, setGroupName] = useState("");
  const [newGroup, setNewGroup] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search");

  // function for fetch users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/info/alluser`, {
        params: {
          search: search || undefined,
        },
      });
      setAlluser(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // function for fecth groups
  const fetchgroups = async () => {
    setLoading(true);

    try {
      const res = await api.get("/info/allgroup", {
        params: {
          search: search || undefined,
        },
      });
      setAllGroup(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // useEffect for search
  useEffect(() => {
    setAlluser([]);
    setAllGroup([]);

    const delay = setTimeout(() => {
      fetchUsers();
      fetchgroups();
    }, 500);

    return () => clearTimeout(delay);
  }, [search]);

  // naviagte to chat page
  const handlechat = (id) => {
    navigate(`/msgpage/${id}`);
  };

  // handle to add contact
  const handleAddContact = async () => {
    setLoading(true);

    try {
      const res = await api.post("/new/adduser", newContact);
      if (res.data.success) {
        alert(res.data.message);
        setAlluser((prev) => [...prev, res.data.user]);
      } else {
        alert(res.data.message);
      }
      setShowPopup(false);
      setNewContact({ userName: "", number: "" });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // handle logout
  const handlelogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // handle selector forr group create form
  const handleSelectUser = (id) => {
    setNewGroup((prev) =>
      prev.includes(id)
        ? prev.filter((userId) => userId !== id)
        : [...prev, id],
    );
  };

  // handle craete group
  const handleCreateGroup = async () => {
    if (!groupName.trim()) {
      alert("Group name required");
      return;
    }

    if (newGroup.length === 0) {
      alert("Select at least 1 user");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/new/creategroup", {
        groupName,
        members: newGroup,
      });

      if (res.data.success) {
        alert("Group created");
        setShowPopup2(false);
        setNewGroup([]);
        setGroupName("");
        fetchgroups();
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // handle close popup for cancel create group
  const handleCloseGroupPopup = () => {
    setShowPopup2(false);
    setNewGroup([]);
    setGroupName("");
  };

  // handler for delete user
  const handledeleteuser = async (id) => {
    setLoading(true);
    try {
      const res = await api.delete(`/new/deleteuser/${id}`);
      if (res.data.success) {
        alert("delete successfully ");
        fetchUsers();
        fetchgroups();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // handler for delete group
  const handledeletegroup = async (id) => {
    setLoading(true);
    try {
      const res = await api.delete(`/new/deletegroup/${id}`);
      if (res.data.success) {
        alert("delete successfully ");
        fetchUsers();
        fetchgroups();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* header */}
      <header className="mainpageheader">
        <h2>WhatsApp</h2>
        <SearchBox />
        <div>
          <p>login as {User.userName}</p>
          <button className="logoutBtn" onClick={handlelogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="userList">
        {loading ? (
          <div className="loadingBox">
            <div className="loader"></div>
            <p>Loading...</p>
          </div>
        ) : (
          <>
            {/* all users */}
            {alluser.map((u) => (
              <div className="userCard" key={u._id}>
                <div className="userInfo" onClick={() => handlechat(u._id)}>
                  <div className="avatar">
                    {u.userName.charAt(0).toUpperCase()}
                  </div>

                  <span className="username">
                    {u.number === User.number
                      ? u.userName + " (you)"
                      : u.userName}
                  </span>
                </div>

                <div className="actionBtns">
                  <span onClick={() => handledeleteuser(u._id)}>
                    <MdDeleteOutline />
                  </span>
                </div>
              </div>
            ))}

            {/* all groups */}
            {allGroup?.map((g) => (
              <div className="userCard" key={g._id}>
                <div className="userInfo" onClick={() => handlechat(g._id)}>
                  <div className="avatar">G</div>

                  <span className="username">{g.groupName} (Group)</span>
                </div>

                <div className="actionBtns">
                  <span onClick={() => handledeletegroup(g._id)}>
                    <MdDeleteOutline />
                  </span>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* form for add and edit contact */}
      {showPopup && (
        <div className="popupOverlay" onClick={() => setShowPopup(false)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <h3>Add Contact</h3>

            <input
              type="text"
              placeholder="Name"
              value={newContact.userName}
              onChange={(e) => {
                setNewContact({ ...newContact, userName: e.target.value });
              }}
            />

            <input
              type="text"
              placeholder="Number"
              value={newContact.number}
              onChange={(e) => {
                setNewContact({
                  ...newContact,
                  number: e.target.value,
                });
              }}
            />

            <div className="popupBtns">
              <button onClick={handleAddContact}>
                {loading ? "saving..." : "save"}
              </button>
              <button onClick={() => setShowPopup(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* form for add group */}
      {showPopup2 && (
        <div className="popupOverlay" onClick={() => setShowPopup2(false)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <h3>Create Group</h3>

            {/* group name input */}
            <input
              type="text"
              placeholder="Group Name"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />

            {/* user list */}
            <div className="groupUserList">
              {alluser.map((u) => (
                <div key={u._id} className="groupUserItem">
                  <input
                    type="checkbox"
                    checked={newGroup.includes(u._id)}
                    onChange={() => handleSelectUser(u._id)}
                  />
                  <span>{u.userName}</span>
                </div>
              ))}
            </div>

            <div className="popupBtns">
              <button onClick={handleCreateGroup}>
                {loading ? "creating..." : "Create"}
              </button>
              <button onClick={handleCloseGroupPopup}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* buttons */}
      <div className="buttonContainer">
        <button className="addBtn" onClick={() => setShowPopup(true)}>
          + Add Contact
        </button>
        <button className="addBtn" onClick={() => setShowPopup2(true)}>
          + Add Group
        </button>
      </div>
    </div>
  );
}
