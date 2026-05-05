export default function handler(req, res) {
  const tasks = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    title: `Task ${i+1}`,
    reward: 10 + i
  }));
  res.json(tasks);
}