import LinkList from "@/components/LinkList";
import { links } from "@/lib/links";

const profile = {
  name: "킬리안 음바페",
  bio: "레알 마드리드 | 10번 공격수",
  avatar: "/profile.jpg",
};

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-md flex-col items-center px-6 py-12">
        {/* 원형 프로필 사진 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.avatar}
          alt="프로필 사진"
          width={150}
          height={150}
          className="h-28 w-28 rounded-full object-cover"
        />

        <h1 className="mt-4 text-2xl font-bold text-black dark:text-zinc-50">
          {profile.name}
        </h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">{profile.bio}</p>

        <LinkList links={links} />
      </main>
    </div>
  );
}
