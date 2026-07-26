import "./Msg.css";
import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/api";
import connectWs from "../../../socket/socket";
import { MdDeleteOutline } from "react-icons/md";
import { MdOutlineEdit } from "react-icons/md";

export default function Msg() {
  const [users, setUsers] = useState([]);
  const socket = useRef(null);
  const timer = useRef(null);
  const [messages, setMessages] = useState([]);
  const [inputMsg, setInputMsg] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [isGroup, setIsGroup] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typers, setTypers] = useState([]);
  const { id } = useParams();
  const [isImageMode, setIsImageMode] = useState(false);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // ueeffect for socket
  useEffect(() => {
    if (users.length <= 1) return;

    socket.current = connectWs();

    socket.current.on("connect", () => {
      socket.current.emit("joinroom", users);
      socket.current.emit("online", currentUser.userName);

      socket.current.on("onlineUsers", (users) => {
        setOnlineUsers(users);
      });
    });

    // for oldmsg
    socket.current.on("oldMsg", setMessages);

    // for newmsg
    socket.current.on("newMsg", (newMsg) => {
      setMessages((prev) => [...prev, newMsg]);
    });

    // for editmsg
    socket.current.on("editMsg", (neweditMsg) => {
      setMessages((prev) =>
        prev.map((msg) => (msg._id === neweditMsg._id ? neweditMsg : msg)),
      );
    });

    // for delete msg
    socket.current.on("deleteMsg", (id) => {
      setMessages((prev) => prev.filter((msg) => msg._id !== id));
    });

    //  typing
    socket.current.on("typing", (userName) => {
      setTypers((prev) => {
        const isExist = prev.find((typer) => typer === userName);
        if (!isExist) {
          return [...prev, userName];
        }
        return prev;
      });
    });

    // stoptyping
    socket.current.on("stopTyping", (userName) => {
      setTypers((prev) => prev.filter((typer) => typer !== userName));
    });

    // for image
    socket.current.on("newImage", (newImageMsg) => {
      setMessages((prev) => [...prev, newImageMsg]);
    });

    return () => {
      socket.current?.disconnect();
    };
  }, [users]);

  // useEffect for other userinfo or groupinfo
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get(`/info/getuser/${id}`);
        if (res.data.group) {
          setIsGroup(true);
          setUsers(res.data.groupinfo.members);
        } else {
          setUsers((prev) => [
            ...prev,
            JSON.parse(localStorage.getItem("user")),
          ]);
          setUsers((prev) => [...prev, res.data.userinfo]);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchUser();
  }, [id]);

  // useEffect for typing ot stoptyping
  useEffect(() => {
    if (!socket.current || !currentUser.userName) return;

    if (inputMsg.trim()) {
      socket.current.emit("typing", currentUser.userName);
      clearTimeout(timer.current);

      timer.current = setTimeout(() => {
        socket.current.emit("stopTyping", currentUser.userName);
      }, 1000);
    } else {
      socket.current.emit("stopTyping", currentUser.userName);
    }

    return () => clearTimeout(timer.current);
  }, [inputMsg, currentUser.userName]);

  // handler for send msg
  const handleSend = () => {
    setLoading(true);
    if (!inputMsg.trim()) return;

    if (editIndex !== null) {
      socket.current.emit("editMsg", {
        id: editIndex,
        msg: inputMsg.trim(),
      });

      setEditIndex(0);
    } else {
      socket.current.emit("sendMsg", {
        msg: inputMsg.trim(),
        sender: currentUser.userName,
      });
    }
    setInputMsg("");
    setLoading(false);
  };

  // handler for editmsg
  const handleedit = (id) => {
    setEditIndex(id);
    const editmsg = messages.find((msg) => msg._id === id);
    setInputMsg(editmsg.msg);
  };

  // handler for deletemsg
  const handledelete = (id) => {
    setInputMsg("");
    socket.current.emit("deleteMsg", id);
  };

  // handler to send and image and receive imageurl send to socket
  const handleImageSend = async () => {
    setLoading(true);
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    const res = await api.post("/upload/image", formData);
    if (res.data.success) {
      socket.current.emit("sendImage", {
        image: res.data.image,
        sender: currentUser.userName,
      });
    }

    setFile(null);
    setIsImageMode(false);
    setLoading(false);
  };

  return (
    <>
      <div className="app">
        {/* CHAT UI */}
        {/* HEADER */}
        <div className="header">
          {/* avatar */}
          <div className="avatar">
            {isGroup ? "G" : users[1]?.userName?.charAt(0).toUpperCase()}
          </div>

          <div className="header-info">
            <span className="username">
              {isGroup
                ? users.map((u) => u.userName).join(", ")
                : users.find((u) => u._id !== currentUser._id)?.userName}
              {isGroup
                ? ""
                : currentUser?.userName === users[1]?.userName
                  ? currentUser?.userName
                  : ""}
            </span>

            {/* status for online and offline and whose typing */}
            <span className="status">
              {isGroup
                ? onlineUsers.length
                  ? onlineUsers.length + " " + "Online"
                  : onlineUsers.length + " " + "Offline"
                : onlineUsers.includes(
                      users.find((u) => u._id !== currentUser._id)?.userName,
                    ) || currentUser?.userName === users[1]?.userName
                  ? "Online"
                  : "Offline"}
              <br />
              {typers.length ? `${typers.join(", ")} typing...` : ""}
            </span>
          </div>
        </div>

        {/* MESSAGES */}
        <div className="chat-box">
          {messages.map((msg, index) => (
            <div
              key={msg._id}
              className={
                msg.sender === currentUser.userName
                  ? "message right"
                  : "message left"
              }
            >
              <div className="message-top">
                {msg.imageInfo ? (
                  <img src={msg.image} alt="chat" className="chat-img" />
                ) : (
                  <span className="msg">{msg.msg}</span>
                )}

                {msg.sender === currentUser.userName && !msg.imageInfo && (
                  <div className="actions">
                    <span onClick={() => handleedit(msg._id)}>
                      <MdOutlineEdit />
                    </span>
                    <span onClick={() => handledelete(msg._id)}>
                      <MdDeleteOutline />
                    </span>
                  </div>
                )}

                {msg.sender === currentUser.userName && msg.imageInfo && (
                  <div className="actions">
                    <span onClick={() => handledelete(msg._id)}>
                      <MdDeleteOutline />
                    </span>
                  </div>
                )}
              </div>

              <div className="message-bottom">
                <span>{msg.sender}</span>
                <span>
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                {msg.edited && <span>Edited</span>}
              </div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="msginput-box">
          {!isImageMode ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="msgform"
            >
              <button
                type="button"
                onClick={() => setIsImageMode(true)}
                className="plus-btn"
                disabled={loading}
              >
                + image
              </button>

              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Type message..."
              />
              <button type="submit" disabled={loading}>
                Send
              </button>
            </form>
          ) : (
            <div className="image-form">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
              />

              <button onClick={handleImageSend} disabled={loading}>
                {loading ? "uploading..." : "upload"}
              </button>
              <button onClick={() => setIsImageMode(false)} disabled={loading}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
