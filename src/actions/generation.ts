
// import { headers } from "next/headers";
// import { redirect } from "next/navigation";
// import { use } from "react";
// import { inngest } from "~/inngest/client";
// import { auth } from "~/lib/auth";
// import { db } from "~/server/db";

// export async function queueSong() {
//   const session = await auth.api.getSession({
//     headers: await headers(),
//   });

//   if (!session) redirect("/auth/sign-in");

//   const song = await db.song.create({
//     data: {
//       userId: session.user.id,
//       title: "Test song song 1",
//       prompt : "Hip-hop",
//       fullDescribedSong: "Hip-hop song",
//     },
//   });

//   await inngest.send({
//     name: "generate-song-event",    
//     data: {
//       songId: song.id, userId: song.id
//     },
//   })
// }