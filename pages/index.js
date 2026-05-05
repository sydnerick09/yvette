import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Business Hub</h1>
      <p>Earn online by completing simple tasks</p>

      <Link href="/register">Register</Link>
      <br/>
      <Link href="/login">Login</Link>
    </div>
  );
}