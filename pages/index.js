import Link from 'next/link';
import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();
  useEffect(()=>{
    router.replace('/auth/login');
  },[])
  
}
// export default function Home() {
//   return (
//     <div className="container">
//       <h1>Next.js JWT + Postgres Example</h1>
//       <p>
//         <Link href="/auth/register">Register</Link> | <Link href="/auth/login">Login</Link> | <Link href="/users">Users</Link>
//       </p>
//       <p>See README for setup instructions.</p>
//     </div>
//   );
// }
