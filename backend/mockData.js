
let counter = 1;
const sessions = [];
const chats = {};

function newSession() {
  const id = "session-" + counter++;
  sessions.push({ id, title: "Session " + id });
  chats[id] = [];
  return id;
}
module.exports = { sessions, chats, newSession };
