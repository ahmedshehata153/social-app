export default function dateModify(date) {
  const x = new Date(date);
  const now = new Date();
  const diff = now - x;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return "Just now";
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  if (days === 1)
    return `Yesterday at ${x.getHours()}:${x
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${monthNames[x.getMonth()]} ${x.getDate()}, ${x.getFullYear()}`;
}
