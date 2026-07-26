export function findRoomId(users) {
  const usersname = users.map((user) => user.userName);
  const roomId = usersname.sort().join("-");
  return roomId;
}

export function Wrapasync(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

export function owner() {
  return "hello from manav";
}
