export function streamSummary(
  taskId: string,
  onChunk: (text: string) => void
) {
  const eventSource = new EventSource(
    `http://localhost:4000/api/tasks/${taskId}/summary`
  );

  eventSource.onmessage = (event) => {
    onChunk(event.data);
  };

  eventSource.onerror = () => {
    eventSource.close();
  };

  return () => eventSource.close();
}