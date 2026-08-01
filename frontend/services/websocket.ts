let socket: WebSocket | null = null;

export function connectWebSocket(
  onTaskUpdate: (task: any) => void
) {
  socket = new WebSocket("ws://localhost:4000/ws");

  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);

    if (message.type === "task.updated") {
      onTaskUpdate(message.payload);
    }
  };

  return () => socket?.close();
}