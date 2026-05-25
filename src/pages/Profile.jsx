import { useEffect, useState } from "react";
import { auth } from "../firebase";
import {
 User,
 Mail,
 Shield,
 KeyRound
} from "lucide-react";

export default function Profile(){

 const [user,setUser]=useState(null);

 useEffect(()=>{
   setUser(auth.currentUser);
 },[]);

 const uid =
 user?.uid
 ? `MED-${user.uid.substring(0,8).toUpperCase()}`
 : "Loading...";

 return(
  <div className="p-8 text-white">

   <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700">

    <div className="flex items-center gap-5 mb-10">

      <div className="w-24 h-24 rounded-full bg-cyan-500 flex items-center justify-center text-4xl font-bold">
       {user?.email?.charAt(0).toUpperCase()}
      </div>

      <div>
       <h1 className="text-4xl font-bold">
        {user?.displayName || "Medical User"}
       </h1>

       <p className="text-slate-400">
        Healthcare Dashboard Account
       </p>
      </div>

    </div>

    <div className="space-y-6">

      <div className="flex gap-4 items-center">
       <Mail/>
       <div>
        <p>Email</p>
        <h2>{user?.email}</h2>
       </div>
      </div>

      <div className="flex gap-4 items-center">
       <KeyRound/>
       <div>
        <p>User ID</p>
        <h2>{uid}</h2>
       </div>
      </div>

      <div className="flex gap-4 items-center">
       <Shield/>
       <div>
        <p>Status</p>
        <h2 className="text-green-400">
         Active Account
        </h2>
       </div>
      </div>

      <div className="flex gap-4 items-center">
       <User/>
       <div>
        <p>Email Verification</p>
        <h2>
         {user?.emailVerified
          ? "Verified"
          : "Not Verified"}
        </h2>
       </div>
      </div>

    </div>

   </div>
  </div>
 );
}