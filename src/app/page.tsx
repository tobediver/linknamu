const profile = {
  name: "킬리안 음바페",
  bio: "레알 마드리드 | 10번 공격수",
  avatar: "/profile.jpg",
};

const links = [
  { title: "Github", url: "https://github.com" },
  { title: "LinkedIn", url: "https://linkedin.com" },
  { title: "Blog", url: "https://example.com" },
];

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

        <ul className="mt-8 flex w-full flex-col gap-4">
          {links.map((link) => (
            <li key={link.title}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-xl border border-zinc-300 bg-white px-5 py-4 text-center font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
